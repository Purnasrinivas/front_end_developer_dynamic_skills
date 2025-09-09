import React from 'react';
import styles from '../styles/TopNavigation.module.css';

const TopNavigation: React.FC = () => {
  return (
    <nav className={styles.topNav}>
      <img src="/tech-care-logo.png" alt="Tech.Care Logo" 
      className={styles.logo}/>
      <div className={styles.navMenu}>
        
        <button className={`${styles.navItem} ${styles.navItemWithIcon}`}>
        <img src="/home-icon.png" alt="Overview" className={styles.navIcon} />Overview</button>
        <button className={`${styles.navItem} ${styles.active} `}>
        <img src="/group_people.png" alt="patients" className={styles.navIcon} />Patients</button>
        <button className={`${styles.navItem} ${styles.navItemWithIcon} `}>
        <img src="/calender-icon.png" alt="calender" className={styles.navIcon} />Schedule</button>
        <button className={`${styles.navItem} ${styles.navItemWithIcon}`}>
        <img src="/message-icon.png" alt="message-icon" className={styles.navIcon} />Message</button>
        <button className={`${styles.navItem} ${styles.navItemWithIcon}`}>
        <img src="/transactions-icon.png" alt="transactions" className={styles.navIcon} />Transactions</button>
      </div>
      <div className={styles.userProfile}>
      <div className={styles.profilePicture}>
      <img src="/senior-doctor-image.png" alt="doctor" width={44} height={44} className={styles.doctorImage} />
      </div>
        <div className={styles.doctorInfo}>
        
          <p className={styles.doctorName}>Dr. Jose Simmons</p>
          <p className={styles.doctorTitle}>General Practitioner</p>
        </div>
        <img src="/settings-icon.png" alt="Settings" className={styles.settingsIcon} />
        <span className={styles.dots}>...</span>
      </div>
    </nav>
  );
};

export default TopNavigation;