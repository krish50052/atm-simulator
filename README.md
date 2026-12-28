# ATM Simulator

[Live demo](https://practice-atm.vercel.app/) · [Portfolio](https://krishchoure.vercel.app/) · [GitHub profile](https://github.com/krish50052)

A Java Swing and MySQL ATM simulator with a browser edition for practising deposits and withdrawals.

**Built with** Java · Swing · MySQL

## Browser edition

An ATM simulator for practising deposits, withdrawals and balance checks with simulated funds. The desktop version uses Java Swing and MySQL. In the browser edition, visitors can try a transaction, see an insufficient balance warning and review a mini statement without entering any banking details.

Open [web/index.html](web/index.html) to try the demo locally. Vercel publishes only the [web](web/) directory.

---

# 🏧 ATM Simulator System

A Java-based ATM simulator application with a modern Swing GUI and MySQL database integration.

## 📊 Quick Links

[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-blue?style=for-the-badge&logo=github)](https://github.com/krish50052/atm-simulator)
[![Java](https://img.shields.io/badge/Java-1.8%2B-red?style=for-the-badge&logo=java)](https://www.java.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0%2B-blue?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

## ⚡ Quick Start

### Prerequisites
- ☕ **Java 8 or higher** - [Download](https://www.oracle.com/java/technologies/javase-jdk8-downloads.html)
- 🗄️ **MySQL 8.0 or higher** - [Download](https://www.mysql.com/downloads/)
- 📦 **Apache Ant** (optional, for building)

### Installation & Run

#### 1️⃣ Clone Repository
```bash
git clone https://github.com/krish50052/atm-simulator.git
cd atm-simulator/ATM-Simulator-System-master/ATM-Simulator-System
```

#### 2️⃣ Setup MySQL Database
```bash
mysql -u root -p
CREATE DATABASE bankmanagementsystem;
USE bankmanagementsystem;
# Import your database schema
```

#### 3️⃣ Build & Run
```bash
# Using Ant
ant clean build
ant run

# Or directly with Java
cd build/classes
java ASimulatorSystem.Login
```

---

## 🎯 Features

✅ **User Authentication**
- Card number login
- PIN verification
- Account signup with personal details

✅ **Bank Operations**
- 💰 Withdraw funds
- 📥 Deposit money
- 📊 Check balance
- 📋 View mini statement
- ⚡ Fast cash withdrawal

✅ **User Management**
- New account registration
- Multi-step signup form
- Personal information storage

---

## 📁 Project Structure

```
ATM-Simulator-System/
├── src/ASimulatorSystem/
│   ├── Login.java              # Login interface
│   ├── Signup.java             # Account registration (Page 1)
│   ├── Signup2.java            # Account registration (Page 2)
│   ├── Signup3.java            # Account registration (Page 3)
│   ├── Transactions.java       # Main transaction menu
│   ├── Deposit.java            # Deposit operation
│   ├── Withdrawl.java          # Withdrawal operation
│   ├── BalanceEquiry.java      # Balance check
│   ├── MiniStatement.java      # Transaction history
│   ├── FastCash.java           # Quick withdrawal
│   ├── Pin.java                # PIN change
│   ├── Conn.java               # Database connection
│   └── icons/                  # UI resources
├── build.xml                   # Ant build file
├── manifest.mf                 # JAR manifest
└── nbproject/                  # NetBeans project files
```

---

## 🔧 Configuration

### Database Connection (Conn.java)
```java
Class.forName("com.mysql.cj.jdbc.Driver");
c = DriverManager.getConnection(
    "jdbc:mysql:///bankmanagementsystem",
    "root",      // Username
    "root"       // Password
);
```

⚠️ **Security Note**: Change default MySQL password before deployment.

---

## 📋 Database Schema

The application requires these tables:
- `signup` - User accounts
- `bank` - Account details  
- `login` - Login credentials
- `transactions` - Transaction history

---

## 🛠️ Development

### Build Commands
```bash
# Clean and build
ant clean build

# Run application
ant run

# Create JAR
ant jar
```

### IDE Setup
- **NetBeans** (Recommended) - Open `nbproject/project.xml`
- **Eclipse** - Import as existing project
- **IntelliJ** - Open project directory

---

## ⚠️ Known Limitations

- Desktop application (GUI-based)
- Single-user local deployment
- Requires MySQL server running locally or on accessible network
- Hardcoded database credentials in source code

---

## 🚀 Future Enhancements

To deploy as a web application:
- [ ] Convert Swing GUI to web-based UI (React/Angular/Vue)
- [ ] Create REST API backend (Spring Boot)
- [ ] Migrate to cloud database
- [ ] Add Docker containerization
- [ ] Deploy to cloud platform (Render, Railway, Heroku)

---

## 📞 Support

For issues or questions:
- 📧 Open an issue on GitHub
- 💬 Check existing issues for solutions
- 📖 Read the documentation above

---

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

**Krish Choure**
- GitHub: [@krish50052](https://github.com/krish50052)

---

## 🙏 Acknowledgments

- Java Swing GUI framework
- MySQL database
- NetBeans IDE

---

**Last Updated**: August 2024  
**Status**: Active Development ✅
