package ictgradschool.industry.swing.Javaswinginterface;

import javax.swing.*;
import java.awt.*;


public class AdminJFrame extends JFrame {
    public AdminJFrame() {
        setTitle("Admin Login");
        setSize(350, 200);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);

        AdminJPanel loginPanel = new AdminJPanel();
        add(loginPanel, BorderLayout.CENTER);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new AdminJFrame().setVisible(true));
    }
}
