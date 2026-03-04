import {Link} from "react-router";

export default function nav() {
    return(
        <nav>
            <ul>
                <li>
                    <Link to="../index.html">Home</Link>
                </li>
                <li>
                    <Link to="../education.html">Education</Link>
                </li>
                <li>
                    <Link to="../experience.html">Experience</Link>
                </li>
                <li>
                    <Link to="../proj.html">Projects</Link>
                </li>
                <li>
                    <Link to="../skills.html">Skills</Link>
                </li>
                <li>
                    <Link to="../lang.html">Languages</Link>
                </li>

            </ul>
        </nav>

    )
}