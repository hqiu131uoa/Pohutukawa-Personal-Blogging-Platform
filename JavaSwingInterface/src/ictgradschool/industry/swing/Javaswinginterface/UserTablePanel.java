package ictgradschool.industry.swing.Javaswinginterface;

import javax.swing.*;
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
        JScrollPane scrollPane = new JScrollPane(userTable);
        add(scrollPane, BorderLayout.CENTER);

        JPanel buttonPanel = new JPanel();
        refreshButton = new JButton("Refresh");
        deleteButton = new JButton("Delete Selected User");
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