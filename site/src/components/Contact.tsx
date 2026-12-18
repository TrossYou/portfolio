import { person } from '@data/site';

/** 모든 페이지 끝에 붙는 연락 칸. 메일 주소와 GitHub 글자 링크뿐이고 폼은 없다 */
export default function Contact() {
  return (
    <footer id="contact" className="wrap site-contact">
      <div className="contact">
        <h2 className="h3 contact__title">함께 일할 자리가 있다면</h2>
        <div className="contact__links">
          <a className="lead contact__link" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <a className="lead contact__link" href={person.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
