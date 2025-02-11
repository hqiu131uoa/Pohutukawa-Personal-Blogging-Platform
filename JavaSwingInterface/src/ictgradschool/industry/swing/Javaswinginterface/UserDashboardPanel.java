package ictgradschool.industry.swing.Javaswinginterface;

import javax.swing.*;
import java.awt.*;
import org.json.JSONObject;

public class UserDashboardPanel extends JPanel {

    private JSONObject currentUser;
    private JButton logoutButton;
    private JLabel welcomeLabel;
    private JTextArea descriptionArea;
    private UserTablePanel userTable;

    public UserDashboardPanel(JSONObject userJson) {
        this.currentUser = userJson;
        setLayout(new BorderLayout(10, 10));
        setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));

        // 顶部区域：显示欢迎信息和登出按钮
        JPanel topPanel = new JPanel(new BorderLayout());
        welcomeLabel = new JLabel("Welcome, " + userJson.optString("username", "User"));
        welcomeLabel.setFont(new Font("Arial", Font.BOLD, 18));
        topPanel.add(welcomeLabel, BorderLayout.WEST);

        logoutButton = new JButton("Logout");
        topPanel.add(logoutButton, BorderLayout.EAST);
        add(topPanel, BorderLayout.NORTH);

        // 为登出按钮添加事件，切换回登录界面
        logoutButton.addActionListener(e -> handleLogout());

        // 中间区域：显示用户描述
        String description = userJson.optString("description", "No description available.");
        descriptionArea = new JTextArea(description);
        descriptionArea.setEditable(false);
        descriptionArea.setLineWrap(true);
        descriptionArea.setWrapStyleWord(true);
        descriptionArea.setFont(new Font("Arial", Font.PLAIN, 14));
        JScrollPane descScroll = new JScrollPane(descriptionArea);
        descScroll.setPreferredSize(new Dimension(400, 100));
        add(descScroll, BorderLayout.CENTER);

        // 底部区域：嵌入用户列表面板
        userTable = new UserTablePanel();
        add(userTable, BorderLayout.SOUTH);
    }

    /**
     * 切换回登录界面（AdminJPanel）
     */
    private void handleLogout() {
        JFrame topFrame = (JFrame) SwingUtilities.getWindowAncestor(this);
        // 清空全局保存的 Cookie（如果有需要）
        AdminJPanel.resetAuthCookie();
        AdminJPanel loginPanel = new AdminJPanel();
        topFrame.setContentPane(loginPanel);
        topFrame.revalidate();
        topFrame.repaint();
    }
}