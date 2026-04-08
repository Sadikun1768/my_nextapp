import Link from "next/link";
import Image from "next/image";



export default function Logo(){
    return (
        <div>
            <Link href="/">
                <Image
                className="border-b my-4"
                    src="/lws_logo.png"
                    width={250}
                    height={100}
                    alt="Picture of the author"
                />

            </Link>

        </div>
    );
}