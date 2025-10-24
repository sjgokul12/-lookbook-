import Navbar from '../Navbar';

export default function NavbarExample() {
  return (
    <div className="h-96 bg-gradient-to-br from-background to-card">
      <Navbar />
      <div className="pt-32 text-center text-muted-foreground">
        Scroll to see navbar effect
      </div>
    </div>
  );
}
