package ictgradschool.industry.swing.Javaswinginterface;

import javax.swing.*;
import java.awt.*;

public class AdminJFrame extends JFrame {
    // **Constructor to set up the AdminJFrame**
    public AdminJFrame() {
        setTitle("Admin Login"); // **Set the title of the frame**
        setSize(350, 200); // **Set the size of the frame**
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE); // **Ensure the application exits when the frame is closed**
        setLocationRelativeTo(null); // **Center the frame on the screen**

        AdminJPanel loginPanel = new AdminJPanel(); // **Create an instance of AdminJPanel**
        add(loginPanel, BorderLayout.CENTER); // **Add the login panel to the center of the frame**
    }

    public static void main(String[] args) {
        // **Schedule a job for the event dispatch thread to create and show the AdminJFrame**
        SwingUtilities.invokeLater(() -> new AdminJFrame().setVisible(true));
    }
}
