import styles from './header.module.css';
import logo from './assets/logo.png'

export default function Header() {
    return (
        <div>
        <header className={styles.title} >
            <img className={styles.logo} src={logo} alt='logo'/>
                Study Time Tracker
        
        </header>
        </div>
        
    );
}
