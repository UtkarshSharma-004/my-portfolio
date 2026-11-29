const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="newspaper-shell newspaper-footer">
      The Utkarsh Times — A personal portfolio publication by Utkarsh Sharma
      <br />
      © {currentYear} • Dream. Learn. Build. Serve.
    </footer>
  );
};

export default Footer;