package ictgradschool.industry.swing.Javaswinginterface;

import javax.swing.*;
import java.awt.*;
import java.net.URL;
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

        // **Top section: Display welcome message and logout button**
        JPanel topPanel = new JPanel(new BorderLayout());
        JPanel welcomePanel = new JPanel(new FlowLayout(FlowLayout.LEFT));

        // **Welcome message**
        welcomeLabel = new JLabel("Welcome, " + userJson.optString("username", "User"));
        welcomeLabel.setFont(new Font("Arial", Font.BOLD, 18));
        welcomePanel.add(welcomeLabel);

        // **User avatar**
        String avatarUrl = userJson.optString("avatarUrl", "default-avatar.png");
        ImageIcon avatarIcon = null;
        try {
            URL url = new URL(avatarUrl);
            avatarIcon = new ImageIcon(new ImageIcon(url).getImage().getScaledInstance(50, 50, Image.SCALE_SMOOTH));
        } catch (Exception e) {
            System.err.println("Error loading avatar image: " + e.getMessage());
            avatarIcon = new ImageIcon(new ImageIcon("default-avatar.png").getImage().getScaledInstance(50, 50, Image.SCALE_SMOOTH));
        }
        JLabel avatarLabel = new JLabel(avatarIcon);
        welcomePanel.add(avatarLabel);

        topPanel.add(welcomePanel, BorderLayout.WEST);

        logoutButton = new JButton("Logout");
        topPanel.add(logoutButton, BorderLayout.EAST);

        gbc.gridx = 0;
        gbc.gridy = 0;
        gbc.weightx = 1;
        gbc.weighty = 0.1; // **Top section takes up 10% of the height**
        add(topPanel, gbc);

        // **Add event to logout button to switch back to login screen**
        logoutButton.addActionListener(e -> handleLogout());

        // **Middle section: Display user information and description**
        JPanel middlePanel = new JPanel(new BorderLayout());
        JPanel userInfoPanel = new JPanel(new FlowLayout(FlowLayout.LEFT));

        // **User information**
        String firstName = userJson.optString("firstName", "First Name");
        String lastName = userJson.optString("lastName", "Last Name");
        int userId = userJson.optInt("id", -1);
        int articleCount = userJson.optInt("article_count", 0);
        JLabel nameLabel = new JLabel(firstName + " " + lastName + " (ID: " + userId + ", Authored Articles: " + articleCount + ")");
        nameLabel.setFont(new Font("Arial", Font.BOLD, 16));

        userInfoPanel.add(nameLabel);
        middlePanel.add(userInfoPanel, BorderLayout.NORTH);

        // **User description**
        String description = userJson.optString("description", "No description available.");
        descriptionArea = new JTextArea(description);
        descriptionArea.setEditable(false);
        descriptionArea.setLineWrap(true);
        descriptionArea.setWrapStyleWord(true);
        descriptionArea.setFont(new Font("Arial", Font.PLAIN, 14));
        JScrollPane descScroll = new JScrollPane(descriptionArea);
        middlePanel.add(descScroll, BorderLayout.CENTER);

        gbc.gridx = 0;
        gbc.gridy = 1;
        gbc.weightx = 1;
        gbc.weighty = 0.2; // **Middle section takes up 20% of the height**
        add(middlePanel, gbc);

        // **Bottom section: Embed the user list panel**
        userTable = new UserTablePanel();

        gbc.gridx = 0;
        gbc.gridy = 2;
        gbc.weightx = 1;
        gbc.weighty = 0.7; // **Bottom section takes up 70% of the height**
        add(userTable, gbc);
    }

    /**
     * **Switch back to the login screen (AdminJPanel)**
     */
    private void handleLogout() {
        JFrame topFrame = (JFrame) SwingUtilities.getWindowAncestor(this);
        // **Clear globally stored cookies if needed**
        AdminJPanel.resetAuthCookie();
        AdminJPanel loginPanel = new AdminJPanel();
        topFrame.setContentPane(loginPanel);
        topFrame.setSize(350, 200); // **Set the login page size**
        topFrame.revalidate();
        topFrame.repaint();
    }
}
