import Link from 'next/link';
import { restaurantData } from '@/lib/data';
import { Logo, InstagramIcon, TikTokIcon, FacebookIcon } from '@/components/icons';

export default function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
                <Logo className="h-8 w-auto text-foreground" />
                <p className="mt-4 text-muted-foreground max-w-xs">{restaurantData.tagline}</p>
            </div>
            <div>
                <h3 className="font-bold tracking-wider uppercase text-muted-foreground">Navigate</h3>
                <ul className="mt-4 space-y-2">
                    {restaurantData.navLinks.map((link) => (
                        <li key={link.name}>
                            <a href={link.href} className="text-foreground/80 hover:text-primary transition-colors">
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
             <div>
                <h3 className="font-bold tracking-wider uppercase text-muted-foreground">Connect</h3>
                 <div className="mt-4 flex gap-4">
                    <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors"><InstagramIcon className="h-6 w-6"/></a>
                    <a href="#" aria-label="TikTok" className="text-muted-foreground hover:text-primary transition-colors"><TikTokIcon className="h-6 w-6"/></a>
                    <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors"><FacebookIcon className="h-6 w-6"/></a>
                </div>
            </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} {restaurantData.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
