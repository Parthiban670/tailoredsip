
import Link from "next/link";

export function SiteFooter() {
    return (
        <footer className="mt-auto border-t bg-background">
            <div className="container py-8 text-center text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} TailoredSip. All rights reserved.</p>
                <div className="mt-2">
                    <Link href="/admin" className="text-sm hover:underline">
                        Admin
                    </Link>
                </div>
            </div>
        </footer>
    );
}
