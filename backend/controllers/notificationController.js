const db = require('../models/db'); // file db.js kết nối MySQL

// Lấy thông báo của user
exports.getNotificationsByUser = (req, res) => {
    const userId = req.params.userId;
    const sql = `SELECT * FROM Notifications WHERE UserId = ? ORDER BY CreatedAt DESC`;
    db.query(sql, [userId], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json(result);
    });
};

// Đánh dấu đã đọc
exports.markAsRead = (req, res) => {
    const { notificationId } = req.body;
    const sql = `UPDATE Notifications SET IsRead = TRUE WHERE Id = ?`;
    db.query(sql, [notificationId], (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ success: true });
    });
};

// Tạo thông báo mới
exports.createNotification = (req, res) => {
    const { userId, type, title, content } = req.body;
    const sql = `INSERT INTO Notifications (UserId, Type, Title, Content) VALUES (?, ?, ?, ?)`;
    db.query(sql, [userId, type, title, content], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ success: true, id: result.insertId });
    });
};
