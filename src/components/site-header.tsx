'use client';

import Link from 'next/link';
import { Coffee, LogOut, Menu, ShoppingCart, User as UserIcon, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { useAuth } from '@/context/auth-context';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';

export function SiteHeader() {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Coffee className="h-8 w-8 text-primary" />
          <span className="text-2xl font-headline font-bold text-primary">
            TailoredSip
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          <Button variant="ghost" asChild>
            <Link href="/#menu">Menu</Link>
          </Button>
          <Button variant="ghost" asChild>
             <Link href="/recommend">Drink Finder</Link>
          </Button>
          <Button variant="ghost" asChild>
             <Link href="/#about">About</Link>
          </Button>
          <Button variant="ghost" asChild>
            {user ? (
                <Link href="/account">My Account</Link>
            ) : (
                <Link href="/login">Login</Link>
            )}
          </Button>
          {user && (
            <Button variant="ghost" onClick={logout}>
                <LogOut className="mr-2" /> Logout
            </Button>
          )}
          <Button asChild>
            <Link href="/cart">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Cart ({itemCount})
            </Link>
          </Button>
        </nav>
        
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>
                    <Link href="/" className="flex items-center gap-3">
                        <Coffee className="h-8 w-8 text-primary" />
                        <span className="text-2xl font-headline font-bold text-primary">TailoredSip</span>
                    </Link>
                </SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-4">
                <SheetClose asChild><Button variant="outline" asChild><Link href="/#menu">Menu</Link></Button></SheetClose>
                <SheetClose asChild><Button variant="outline" asChild><Link href="/recommend">Drink Finder</Link></Button></SheetClose>
                <SheetClose asChild><Button variant="outline" asChild><Link href="/#about">About</Link></Button></SheetClose>
                
                <Separator />
                
                <SheetClose asChild>
                    <Button variant="outline" asChild>
                        <Link href="/cart">
                          <ShoppingCart className="mr-2 h-4 w-4" /> Cart ({itemCount})
                        </Link>
                    </Button>
                </SheetClose>

                {user ? (
                    <>
                        <SheetClose asChild>
                            <Button variant="outline" asChild>
                                <Link href="/account">
                                    <UserIcon className="mr-2 h-4 w-4" /> My Account
                                </Link>
                            </Button>
                        </SheetClose>
                        <SheetClose asChild>
                            <Button variant="ghost" onClick={logout}>
                                <LogOut className="mr-2 h-4 w-4" /> Logout
                            </Button>
                        </SheetClose>
                    </>
                ) : (
                    <SheetClose asChild>
                        <Button asChild>
                            <Link href="/login">
                                <UserIcon className="mr-2 h-4 w-4" /> Login
                            </Link>
                        </Button>
                    </SheetClose>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
