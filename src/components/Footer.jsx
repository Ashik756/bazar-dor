export default function Footer() {
    return (
        <footer className="w-full border-t border-slate-200/80 bg-white text-[#64748b]">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2.5 px-4 py-5 text-center text-xs sm:px-6 sm:text-sm md:flex-row md:gap-4 md:text-left lg:px-8">
                <p className="font-medium leading-relaxed">
                    বাজার দর — প্রয়োজনীয় পণ্যের দাম এক নজরে।
                </p>
                <p className="leading-relaxed md:text-right">
                    সকল দাম সম্ভাব্য; বাজার অবস্থার ওপর নির্ভর করে পরিবর্তিত হয়।
                </p>
            </div>
        </footer>
    );
}
