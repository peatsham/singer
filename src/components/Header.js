// const Title = ({ title, subtitle }) => {
//     return (
//         <>
//             <h1>{title}</h1>
//             <h2>{subtitle}</h2>
//         </>
//     );
// }

// export default Title;

import styles from "./Header.module.css";

const Header = ({ title, subtitle }) => {
  return (
    <div className={styles.header}>
      <h1>{title}</h1>
      <h2>{subtitle}</h2>
    </div>
  );
};

export default Header;
