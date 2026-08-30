import Link from "next/link";


export default function Footer() {
  return (
    <footer>
        <div className='mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-10 text-sm text-muted-foregound md:flex-row'>
            <p>
                &copy; {new Date().getFullYear()} SelahGirls. All Rights reserved.
            </p>

            <div className='flex gap-6'>
                <Link href="/terms">Terms</Link>
                <Link href="/Privacy-policy">Privacy Policy</Link>
                <Link href="/cookies">Cookies</Link>
            </div>
        </div>
    </footer>
    
  )
}
