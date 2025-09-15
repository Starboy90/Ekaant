export default function Footer({ footer }) {
  return (
    <footer id="contact" className="footer">
      <div className="footer-left">
        <p>{footer.heading}</p>
      </div>
      <div className="footer-right">
        <p><strong>CALL/WHATSAPP: {footer.contact.phone}</strong> </p>
        <p><strong>EMAIL: {footer.contact.email}</strong> </p>
        <p><strong>INSTAGRAM:{footer.contact.instagram}</strong> </p>
        <p>LOCATION:{footer.contact.location}</p>
      </div>
    </footer>
  );
}
