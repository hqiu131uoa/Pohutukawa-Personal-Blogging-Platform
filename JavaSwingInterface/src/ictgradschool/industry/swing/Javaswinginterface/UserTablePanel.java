package ictgradschool.industry.swing.Javaswinginterface;

import javax.swing.*;
import javax.swing.table.DefaultTableCellRenderer;
import javax.swing.table.JTableHeader;
import javax.swing.table.TableCellRenderer;
import javax.swing.table.TableColumnModel;

import java.awt.*;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import org.json.JSONArray;
import org.json.JSONObject;

public class UserTablePanel extends JPanel {
    private JTable userTable;
    private UserTableModel tableModel;
    private JButton refreshButton;
    private JButton deleteButton;

    // **Backend API URL (modify as needed)**
    private static final String USERS_API_URL = "http://localhost:3000/api/users";

    public UserTablePanel() {
        setLayout(new BorderLayout());
        tableModel = new UserTableModel();
        userTable = new JTable(tableModel);

        // **Configure column model**
        TableColumnModel columnModel = userTable.getColumnModel();
        columnModel.getColumn(0).setPreferredWidth(20); // **ID column**
        columnModel.getColumn(4).setPreferredWidth(350); // **Description column**
        columnModel.getColumn(5).setPreferredWidth(80); // **Authored Articles column**

        // **Configure row color**
        userTable.setDefaultRenderer(Object.class, new TableCellRenderer() {
            private final DefaultTableCellRenderer renderer = new DefaultTableCellRenderer();

            @Override
            public Component getTableCellRendererComponent(JTable table, Object value, boolean isSelected, boolean hasFocus, int row, int column) {
                Component c = renderer.getTableCellRendererComponent(table, value, isSelected, hasFocus, row, column);
                if (!isSelected) {
                    c.setBackground(row % 2 == 0 ? new Color(230, 230, 230) : Color.WHITE);
                }
                c.setFont(new Font("Arial", Font.PLAIN, 14));
                return c;
            }
        });

        // **Set header font**
        JTableHeader header = userTable.getTableHeader();
        header.setFont(new Font("Arial", Font.BOLD, 14));

        JScrollPane scrollPane = new JScrollPane(userTable);
        add(scrollPane, BorderLayout.CENTER);

        JPanel buttonPanel = new JPanel();
        refreshButton = new JButton("Refresh");
        refreshButton.setPreferredSize(new Dimension(150, 40)); // **Resize button**
        deleteButton = new JButton("Delete Selected User");
        deleteButton.setPreferredSize(new Dimension(150, 40)); // **Resize button**
        buttonPanel.add(refreshButton);
        buttonPanel.add(deleteButton);
        add(buttonPanel, BorderLayout.SOUTH);

        refreshButton.addActionListener(e -> loadUserData());
        deleteButton.addActionListener(e -> deleteSelectedUser());

        // **Initial data load**
        loadUserData();
    }

    // **Load user data from backend API**
    public void loadUserData() {
        try {
            URL url = new URL(USERS_API_URL);
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("GET");
            // **Set Cookie if needed**
            // conn.setRequestProperty("Cookie", AdminJPanel.getAuthCookie());
            int responseCode = conn.getResponseCode();
            if (responseCode == 200) {
                String response = readResponse(conn);
                // **First parse as JSONObject**
                JSONObject obj = new JSONObject(response);
                // **Then extract "users" array**
                JSONArray jsonArray = obj.getJSONArray("users");
                tableModel.setData(jsonArray);
            } else {
                JOptionPane.showMessageDialog(this, "Failed to load user data, response code: " + responseCode, "Error", JOptionPane.ERROR_MESSAGE);
            }
        } catch (Exception e) {
            JOptionPane.showMessageDialog(this, "Error loading user data: " + e.getMessage(), "Error", JOptionPane.ERROR_MESSAGE);
        }
    }

    // **Delete the selected user**
    private void deleteSelectedUser() {
        int selectedRow = userTable.getSelectedRow();
        if (selectedRow < 0) {
            JOptionPane.showMessageDialog(this, "No user selected.", "Error", JOptionPane.ERROR_MESSAGE);
            return;
        }
        String userId = tableModel.getUserIdAt(selectedRow);
        int confirm = JOptionPane.showConfirmDialog(this, "Are you sure you want to delete user with ID " + userId + "?", "Confirm Delete", JOptionPane.YES_NO_OPTION);
        if (confirm != JOptionPane.YES_OPTION) {
            return;
        }
        try {
            URL url = new URL(USERS_API_URL + "/" + userId);
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("DELETE");
            conn.setRequestProperty("Content-Type", "application/json");
            // **Set Cookie if needed**
            String cookie = AdminJPanel.getAuthCookie();
            if (cookie != null && !cookie.isEmpty()) {
                conn.setRequestProperty("Cookie", cookie);
            }
            int responseCode = conn.getResponseCode();
            if (responseCode == 200) {
                JOptionPane.showMessageDialog(this, "User deleted successfully.", "Success", JOptionPane.INFORMATION_MESSAGE);
                loadUserData();
            } else {
                JOptionPane.showMessageDialog(this, "Failed to delete user, response code: " + responseCode, "Error", JOptionPane.ERROR_MESSAGE);
            }
        } catch(Exception e) {
            JOptionPane.showMessageDialog(this, "Error deleting user: " + e.getMessage(), "Error", JOptionPane.ERROR_MESSAGE);
        }
    }

    // **Read the response from HttpURLConnection (helper method)**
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
}
