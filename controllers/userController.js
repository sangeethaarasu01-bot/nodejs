const db = require('../config/db');

exports.getUsers = (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if(err){
            console.log('Error fetching the users', err);
            return res.status(500).json({ error: 'Database query failed' });
        }   
        res.json(results);   
    })
};

exports.addUsers = (req, res) => {
    const { username, password, email, phone } = req.body;
    if(!username || !password || !email || !phone){
        return res.json({error: 'All fields are required'});
    }

    //Validation for email and phone number

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
        return res.json({ error: 'Invalid email format'});
    }

    const phoneRegex = /^[0-9]{10,15}$/;
    if(!phoneRegex.test(phone)){
        return res.json({ error: 'Invalid phone number format'});
    }
    db.query('INSERT INTO users (username, password, email, phone) VALUES (?, ?, ?, ?)',
        [username, password, email, phone],
        (err, results) => {
            if (err) {
                console.log('Error listing the users', err);
                return res.json({ error: 'Database insert failed'});
            } else {
                res.json({userId: results.insertId, username, password, email, phone});
            }
        }
    )

}

exports.deleteUser = (req, res) => {
    const userId = req.params.id;
    db.query('DELETE FROM users WHERE id = ?', [userId], (err, results) => {
        if(err){
            console.log('Error deleting the user', err);
            return res.json({error : 'Database delete failed'});
        }
        res.json({ message: 'User deleted successfully'});
    })
}

exports.updateUser = (req, res) => {
    const userId = req.params.id;
    const { username, password, email, phone} = req.body;
    if(!username || !password || !email || !phone){
        return res.json({error: "All fields are required"});
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
        return res.json({ error: 'Invalid email format'});
    }

    const phoneRegex = /^[0-9]{10,15}$/;
    if(!phoneRegex.test(phone)){
        return res.json({ error: 'Invalid phone number format'});
    }

    db.query('UPDATE users SET username = ?, password = ?, email = ?, phone = ? WHERE id = ?',
        [username, password, email, phone, userId],
        (err, results) => {
            if(err){
                console.log('Error updating the user', err);
                return res.json({ error: 'Database update failed'});
            } 
                res.json({ userId, username, password, email, phone});
        }
    )
}