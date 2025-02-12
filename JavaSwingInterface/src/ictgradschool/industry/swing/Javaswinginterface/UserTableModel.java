package ictgradschool.industry.swing.Javaswinginterface;

import javax.swing.table.AbstractTableModel;
import org.json.JSONArray;
import org.json.JSONObject;

public class UserTableModel extends AbstractTableModel {
    private JSONArray data = new JSONArray();
    private String[] columnNames = {"UserID", "Username", "First Name", "Last Name", "Description", "Authored Articles"};
    
    // **Set data and refresh the table**
    public void setData(JSONArray data) {
        this.data = data;
        fireTableDataChanged();
    }

    // **Get the User ID at a specific row**
    public String getUserIdAt(int rowIndex) {
        JSONObject user = data.getJSONObject(rowIndex);
        return user.optString("id", "");
    }

    @Override
    public int getRowCount() {
        return data.length();
    }

    @Override
    public int getColumnCount() {
        return columnNames.length;
    }

    @Override
    public String getColumnName(int col) {
        return columnNames[col];
    }

    @Override
    public Object getValueAt(int rowIndex, int columnIndex) {
        JSONObject user = data.getJSONObject(rowIndex);
        switch (columnIndex) {
            case 0:
                return user.optString("id", "");
            case 1:
                return user.optString("username", "");
            case 2:
                return user.optString("firstName", "");
            case 3:
                return user.optString("lastName", "");
            case 4:
                return user.optString("description", "");
            case 5:
                return user.optString("article_count", "0");
            default:
                return "";
        }
    }
}
