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
    
    // **Used to store the cookie received from the backend after login (e.g., authToken)**
    private static String authCookie = "";

    // **Backend login API URL, adjust according to your actual setup**
    private static final String LOGIN_API_URL = "http://localhost:3000/api/users/admin/login"; 
    private static final String USER_API_URL = "http://localhost:3000/api/users/";

    public AdminJPanel() {
        setLayout(new GridBagLayout());
        GridBagConstraints gbc = new GridBagConstraints();
        gbc.insets = new Insets(5, 5, 5, 5);
        Font customFont = new Font("Arial", Font.BOLD, 14);

        // **Username Label**
       gbc.gridx = 0;
       gbc.gridy = 0;
       JLabel usernameLabel = new JLabel("Username:");
       usernameLabel.setFont(customFont);
       add(usernameLabel, gbc);
  
       gbc.gridx = 1;
       gbc.weightx = 1.0; // **Increase horizontal weight**
       gbc.fill = GridBagConstraints.HORIZONTAL; // **Make the input field fill horizontally**
       usernameField = new JTextField(15);
       add(usernameField, gbc);

        // **Password Label**
        gbc.gridx = 0;
        gbc.gridy = 1;
        gbc.weightx = 0; // **Reset horizontal weight**
        gbc.fill = GridBagConstraints.NONE; // **Reset fill**
        JLabel passwordLabel = new JLabel("Password:");
        passwordLabel.setFont(customFont);
        add(passwordLabel, gbc);

        gbc.gridx = 1;
        gbc.weightx = 1.0; // **Increase horizontal weight**
        gbc.fill = GridBagConstraints.HORIZONTAL; // **Make the input field fill horizontally**
        passwordField = new JPasswordField(15);
        add(passwordField, gbc);

        // **Login Button**
        gbc.gridx = 0;
        gbc.gridy = 2;
        gbc.weightx = 0; // **Reset horizontal weight**
        gbc.fill = GridBagConstraints.NONE; // **Reset fill**
        gbc.anchor = GridBagConstraints.WEST; // **left-align**
        loginButton = new JButton("Login");
        add(loginButton, gbc);

        // **Quit Button**
        gbc.gridx = 1;
        logoutButton = new JButton("Quit");
        gbc.anchor = GridBagConstraints.EAST; // **right-align**
        add(logoutButton, gbc);

        // **Message Label**
        gbc.gridy = 3;
        gbc.gridwidth = 2;
        messageLabel = new JLabel(" ");
        messageLabel.setForeground(Color.RED);
        add(messageLabel, gbc);

        // **Action listeners**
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
        
        // **Disable login button and show progress message to avoid multiple clicks**
        loginButton.setEnabled(false);
        messageLabel.setText("Logging in...");
    
        // **Create a SwingWorker to execute network requests in the background**
        SwingWorker<JSONObject, Void> worker = new SwingWorker<JSONObject, Void>() {
            @Override
            protected JSONObject doInBackground() throws Exception {
                // **Move the network request and JSON handling code previously in handleLogin to here**
                URL url = new URL(LOGIN_API_URL);
                HttpURLConnection conn = (HttpURLConnection) url.openConnection();
                conn.setRequestMethod("POST");
                conn.setRequestProperty("Content-Type", "application/json");
                conn.setDoOutput(true);
    
                // **Construct JSON request body**
                JSONObject json = new JSONObject();
                json.put("username", username);
                json.put("password", password);
    
                // **Send JSON data**
                try (OutputStream os = conn.getOutputStream()) {
                    byte[] input = json.toString().getBytes("utf-8");
                    os.write(input, 0, input.length);
                }
    
                int responseCode = conn.getResponseCode();
                if (responseCode != 200) {
                    throw new IOException("Server error: " + responseCode);
                }
    
                // **Get cookie from response header**
                String cookie = conn.getHeaderField("Set-Cookie");
                if (cookie != null) {
                    // **Save the cookie (e.g., store it in a static variable)**
                    AdminJPanel.authCookie = cookie;
                    System.out.println("Cookie received: " + AdminJPanel.authCookie);
                }
    
                // **Read response body**
                String response = readResponse(conn);
                JSONObject responseBody = new JSONObject(response);
                
                // **Check if the response contains userId; if not, consider it a login failure**
                if (!responseBody.has("userId")) {
                    throw new Exception("Login failed: No userId returned");
                }
                
                String userId = responseBody.get("userId").toString();
                // **Get full user data using userId**
                JSONObject userJson = fetchUserData(userId);
                if (userJson == null) {
                    throw new Exception("Unable to fetch user information");
                }
                
                return userJson;  // **Return the complete user JSON object**
            }
    
            @Override
            protected void done() {
                try {
                    JSONObject userJson = get();  // **Get the return value from doInBackground**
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
     * **Read response data from HttpURLConnection (helper method)**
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
     * **Call GET user API to get the full user object using userId (to be called in a background thread)**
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
            throw new IOException("Failed to fetch user information, response code: " + responseCode);
        }
        String response = readResponse(conn);
        return new JSONObject(response);
    }

    /**
     * **Switch the interface to the user dashboard and pass in the user JSON data**
     */
    private void switchToUserDashboard(JSONObject userJson) {
        JFrame topFrame = (JFrame) SwingUtilities.getWindowAncestor(this);
        UserDashboardPanel dashboard = new UserDashboardPanel(userJson);
        topFrame.setContentPane(dashboard);
        topFrame.setSize(1000, 800); // **Set the window size**
        topFrame.revalidate();
        topFrame.repaint();
    }

    private void handleQuit() {
        System.exit(0); // **Exit the program**
    }
    
    // **Provide a static method for external clearing of cookies (e.g., called during logout)**
    public static void resetAuthCookie() {
        authCookie = "";
    }

    public static String getAuthCookie() {
        return authCookie;
    }
}
