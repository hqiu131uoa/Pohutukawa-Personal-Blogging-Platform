package ictgradschool.industry.swing.Javaswinginterface;

import javax.swing.*;
import java.awt.*;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import org.json.JSONObject;

public class AdminJPanel extends JPanel {

    
    private JTextField usernameField;
    private JPasswordField passwordField;
    private JButton loginButton, logoutButton;
    private JLabel messageLabel;
    
    // 用于存储登录后从后端收到的 Cookie（例如 authToken）
    private static String authCookie = "";

    // 后端登录接口 URL，请根据实际情况调整
    private static final String LOGIN_API_URL = "http://localhost:3000/api/users/admin/login"; 
    private static final String USER_API_URL = "http://localhost:3000/api/users/";

 
    public AdminJPanel() {
        setLayout(new GridBagLayout());
        GridBagConstraints gbc = new GridBagConstraints();
        gbc.insets = new Insets(5, 5, 5, 5);
        Font customFont = new Font("Arial", Font.BOLD, 14);


        // Username Label
       gbc.gridx = 0;
       gbc.gridy = 0;
       JLabel usernameLabel = new JLabel("Username:");
       usernameLabel.setFont(customFont);
       add(usernameLabel, gbc);
  
       gbc.gridx = 1;
       gbc.weightx = 1.0; // 增加水平权重
       gbc.fill = GridBagConstraints.HORIZONTAL; // 使输入框水平填充
       usernameField = new JTextField(15);
       add(usernameField, gbc);

        
        // Password Label
        gbc.gridx = 0;
        gbc.gridy = 1;
        gbc.weightx = 0; // 重置水平权重
        gbc.fill = GridBagConstraints.NONE; // 重置填充
        JLabel passwordLabel = new JLabel("Password:");
        passwordLabel.setFont(customFont);
        add(passwordLabel, gbc);

        gbc.gridx = 1;
        gbc.weightx = 1.0; // 增加水平权重
        gbc.fill = GridBagConstraints.HORIZONTAL; // 使输入框水平填充
        passwordField = new JPasswordField(15);
        add(passwordField, gbc);

        // Login Button
        gbc.gridx = 0;
        gbc.gridy = 2;
        gbc.weightx = 0; // 重置水平权重
        gbc.fill = GridBagConstraints.NONE; // 重置填充
        gbc.anchor = GridBagConstraints.WEST; // left-align
        loginButton = new JButton("Login");
        add(loginButton, gbc);

        // quit Button
        gbc.gridx = 1;
        logoutButton = new JButton("Quit");
        gbc.anchor = GridBagConstraints.EAST; // right-align
        add(logoutButton, gbc);

        // Message Label
        gbc.gridy = 3;
        gbc.gridwidth = 2;
        messageLabel = new JLabel(" ");
        messageLabel.setForeground(Color.RED);
        add(messageLabel, gbc);

        // actionlistener
        loginButton.addActionListener(e -> handleLogin());
        logoutButton.addActionListener(e -> handleQuit());
    }

    private void handleLogin() {
        String username = usernameField.getText().trim();
        String password = new String(passwordField.getPassword()).trim();
    
        if (username.isEmpty() || password.isEmpty()) {
            JOptionPane.showMessageDialog(this, "Please enter Password & Username", "Error", JOptionPane.ERROR_MESSAGE);
            return;
        }
        
        // 禁用登录按钮，并显示进度提示，避免重复点击
        loginButton.setEnabled(false);
        messageLabel.setText("Logging in...");
    
        // 创建 SwingWorker 来在后台执行网络请求
        SwingWorker<JSONObject, Void> worker = new SwingWorker<JSONObject, Void>() {
            @Override
            protected JSONObject doInBackground() throws Exception {
                // 将之前 handleLogin 中的网络请求和 JSON 处理代码搬到这里
                URL url = new URL(LOGIN_API_URL);
                HttpURLConnection conn = (HttpURLConnection) url.openConnection();
                conn.setRequestMethod("POST");
                conn.setRequestProperty("Content-Type", "application/json");
                conn.setDoOutput(true);
    
                // 构造 JSON 请求体
                JSONObject json = new JSONObject();
                json.put("username", username);
                json.put("password", password);
    
                // 发送 JSON 数据
                try (OutputStream os = conn.getOutputStream()) {
                    byte[] input = json.toString().getBytes("utf-8");
                    os.write(input, 0, input.length);
                }
    
                int responseCode = conn.getResponseCode();
                if (responseCode != 200) {
                    throw new IOException("服务器错误：" + responseCode);
                }
    
                // 从响应头中获取 Cookie
                String cookie = conn.getHeaderField("Set-Cookie");
                if (cookie != null) {
                    // 保存 Cookie（例如存储到静态变量中）
                    AdminJPanel.authCookie = cookie;
                    System.out.println("Cookie received: " + AdminJPanel.authCookie);
                }
    
                // 读取响应体
                String response = readResponse(conn);
                JSONObject responseBody = new JSONObject(response);
                
                // 检查是否包含 userId，若没有则视为登录失败
                if (!responseBody.has("userId")) {
                    throw new Exception("登录失败：无 userId 返回");
                }
                
                String userId = responseBody.get("userId").toString();
                // 通过 userId 获取完整的用户数据
                JSONObject userJson = fetchUserData(userId);
                if (userJson == null) {
                    throw new Exception("无法获取用户信息");
                }
                
                return userJson;  // 返回完整用户 JSON 对象
            }
    
            @Override
            protected void done() {
                try {
                    JSONObject userJson = get();  // 获取 doInBackground 的返回值
                    JOptionPane.showMessageDialog(AdminJPanel.this, "Login successful!", "Success", JOptionPane.INFORMATION_MESSAGE);
                    switchToUserDashboard(userJson);
                } catch (Exception e) {
                    JOptionPane.showMessageDialog(AdminJPanel.this, "Login failure：" + e.getMessage(), "Error", JOptionPane.ERROR_MESSAGE);
                    messageLabel.setText("Login failed");
                } finally {
                    loginButton.setEnabled(true);
                }
            }
        };
    
        worker.execute();
    }
    
    /**
     * 读取 HttpURLConnection 的响应数据（辅助方法）
     */
    private String readResponse(HttpURLConnection conn) throws IOException {
        StringBuilder response = new StringBuilder();
        try (BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), "utf-8"))) {
            String line;
            while ((line = br.readLine()) != null) {
                response.append(line.trim());
            }
        }
        return response.toString();
    }
    
    /**
     * 根据 userId 调用 GET 用户 API 获取完整用户对象（在后台线程中调用）
     */
    private JSONObject fetchUserData(String userId) throws IOException {
        URL url = new URL(USER_API_URL + userId);
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        conn.setRequestMethod("GET");
        if (!AdminJPanel.authCookie.isEmpty()) {
            conn.setRequestProperty("Cookie", AdminJPanel.authCookie);
        }
        int responseCode = conn.getResponseCode();
        if (responseCode != 200) {
            throw new IOException("获取用户信息失败，响应码：" + responseCode);
        }
        String response = readResponse(conn);
        return new JSONObject(response);
    }

 
    /**
     * 切换界面到用户面板，并传入用户 JSON 数据
     */
    private void switchToUserDashboard(JSONObject userJson) {
        JFrame topFrame = (JFrame) SwingUtilities.getWindowAncestor(this);
        UserDashboardPanel dashboard = new UserDashboardPanel(userJson);
        topFrame.setContentPane(dashboard);
        topFrame.setSize(1000, 800); // 设置窗口大小
        topFrame.revalidate();
        topFrame.repaint();
    }

    // private void handleLogout() {
    //     usernameField.setText("");
    //     passwordField.setText("");
    //     // 这里也可以清除 authCookie
    //     authCookie = "";
    //     JOptionPane.showMessageDialog(this, "Logged out successfully.", "Logout", JOptionPane.INFORMATION_MESSAGE);
    // }

    private void handleQuit() {
        System.exit(0); // 退出程序
    }
    
    // 提供一个静态方法供外部清除 Cookie（例如登出时调用）
    public static void resetAuthCookie() {
        authCookie = "";
    }

    public static String getAuthCookie() {
        return authCookie;
    }
}