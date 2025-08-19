import Link from "next/link"
import styles from "./projects.module.css"

export default function ProjectList() {
  return (
    <main>
      <h1>ProjectsList</h1>

      <ul className={styles.links}>
        <Link href='/projects/jobit'>
          <li>JobIt</li>
        </Link>
        <Link href='/projects/carrent'>
          <li>Car Rent</li>
        </Link>
        <Link href='/projects/hipnode'>
          <li>HipNode</li>
        </Link>
      </ul>

    </main >
  )
}
