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
        setLayout(new GridBagLayout());
        GridBagConstraints gbc = new GridBagConstraints();
        gbc.insets = new Insets(10, 10, 10, 10);
        gbc.fill = GridBagConstraints.BOTH;

        //top welcome and logout
        JPanel topPanel = new JPanel(new BorderLayout());
        welcomeLabel = new JLabel("Welcome, " + userJson.optString("username", "User"));
        welcomeLabel.setFont(new Font("Arial", Font.BOLD, 18));
        topPanel.add(welcomeLabel, BorderLayout.WEST);

        logoutButton = new JButton("Logout");
        topPanel.add(logoutButton, BorderLayout.EAST);

        gbc.gridx = 0;
        gbc.gridy = 0;
        gbc.weightx = 1;
        add(topPanel, gbc);

        // actionlistener
        logoutButton.addActionListener(e -> handleLogout());

        // description
        String description = userJson.optString("description", "No description available.");
        descriptionArea = new JTextArea(description);
        descriptionArea.setEditable(false);
        descriptionArea.setLineWrap(true);
        descriptionArea.setWrapStyleWord(true);
        descriptionArea.setFont(new Font("Arial", Font.PLAIN, 14));
        JScrollPane descScroll = new JScrollPane(descriptionArea);

        gbc.gridx = 0;
        gbc.gridy = 1;
        gbc.weightx = 1;
        gbc.weighty = 0.2; // description 40%
        add(descScroll, gbc);

        // 底部区域：嵌入用户列表面板
        userTable = new UserTablePanel();
        gbc.gridx = 0;
        gbc.gridy = 2;
        gbc.weightx = 1;
        gbc.weighty = 0.7; // table 60%
        add(userTable, gbc);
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
        topFrame.setSize(350, 200);
        topFrame.revalidate();
        topFrame.repaint();
    }
}