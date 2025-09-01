import Image from "next/image";
import Navbar from "@/components/Nav";
export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center p-2">

      <h1 className="text-4xl font-bold text-center">
        Welcome to <span className="text-blue-600">Next.js!</span>
      </h1>
     
    </div>
  );
}
