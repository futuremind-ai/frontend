import styles from './SidebarSectionTitle.module.css';

const SidebarSectionTitle = ({ children, className = '' }) => (
  <h2 className={`${styles.title} ${className}`.trim()}>{children}</h2>
);

export default SidebarSectionTitle;
