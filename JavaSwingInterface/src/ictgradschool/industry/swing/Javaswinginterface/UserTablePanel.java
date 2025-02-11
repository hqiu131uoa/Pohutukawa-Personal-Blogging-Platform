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

    // 后端 API 地址（根据实际情况修改）
    private static final String USERS_API_URL = "http://localhost:3000/api/users";

    public UserTablePanel() {
        setLayout(new BorderLayout());
        tableModel = new UserTableModel();
        userTable = new JTable(tableModel);

        // columnModel
        TableColumnModel columnModel = userTable.getColumnModel();
        columnModel.getColumn(0).setPreferredWidth(20); // ID 
        columnModel.getColumn(4).setPreferredWidth(350); // Description
        columnModel.getColumn(5).setPreferredWidth(80); // Authored Articles

        // row color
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

        // header font
        JTableHeader header = userTable.getTableHeader();
        header.setFont(new Font("Arial", Font.BOLD, 14));


        JScrollPane scrollPane = new JScrollPane(userTable);
        add(scrollPane, BorderLayout.CENTER);

        JPanel buttonPanel = new JPanel();
        refreshButton = new JButton("Refresh");
        refreshButton.setPreferredSize(new Dimension(150, 40)); // resize button
        deleteButton = new JButton("Delete Selected User");
        deleteButton.setPreferredSize(new Dimension(150, 40)); // resize button
        buttonPanel.add(refreshButton);
        buttonPanel.add(deleteButton);
        add(buttonPanel, BorderLayout.SOUTH);

        refreshButton.addActionListener(e -> loadUserData());
        deleteButton.addActionListener(e -> deleteSelectedUser());

        // 初始加载数据
        loadUserData();
    }

    public void loadUserData() {
    try {
        URL url = new URL(USERS_API_URL);
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        conn.setRequestMethod("GET");
        // 如果需要传递 Cookie，请在此设置
        // conn.setRequestProperty("Cookie", AdminJPanel.getAuthCookie());
        int responseCode = conn.getResponseCode();
        if (responseCode == 200) {
            String response = readResponse(conn);
            // 先解析为 JSONObject
            JSONObject obj = new JSONObject(response);
            // 再提取 "users" 数组
            JSONArray jsonArray = obj.getJSONArray("users");
            tableModel.setData(jsonArray);
        } else {
            JOptionPane.showMessageDialog(this, "Failed to load user data, response code: " + responseCode, "Error", JOptionPane.ERROR_MESSAGE);
        }
    } catch (Exception e) {
        JOptionPane.showMessageDialog(this, "Error loading user data: " + e.getMessage(), "Error", JOptionPane.ERROR_MESSAGE);
    }
}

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
            // 设置 Cookie，如果需要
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