import Image from 'next/image';
import styles from './Professional.module.css';
export default function BrandMark(){return <span className={styles.wordmark}><Image src="/images/logo-transparent.png" width={176} height={176} alt="Inspire International Employment" /></span>;}
