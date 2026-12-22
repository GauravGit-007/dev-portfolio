import { profile } from '@/lib/data/profile';

export function Footer() {
  return (
    <footer className="band footer">
      <div className="wrap">
        <div>
          <h2>Have something hard to build?</h2>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <ul>
          <li><a href={profile.github}>GitHub</a></li>
          <li><a href={profile.linkedin}>LinkedIn</a></li>
          <li><a href={profile.leetcode}>LeetCode</a></li>
          <li><a href="/resume.pdf">Resume (PDF)</a></li>
        </ul>
        <p>{profile.name}, {profile.place}</p>
      </div>
    </footer>
  );
}
