import { DynamicIcon } from 'lucide-react/dynamic';

export const LinksPages = () => {
  return (
    <div className="fixed top-1/2 right-0 -translate-y-1/2 z-1 flex flex-col border-l border-[#2C344B] bg-[#1D2233] rounded-l-md shadow-lg overflow-hidden">
      <a
        href="https://github.com/jaisemberg2022/weather-app-react.git"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center p-3 text-[#E0E6F2] hover:bg-[#2C344B]  border-b border-[#2C344B]"
      >
        <DynamicIcon name="github" size={20} />
      </a>

      <a
        href="https://www.linkedin.com/in/jaidertoro2003/"
        target="_blank"
        className="flex items-center justify-center p-3 text-[#E0E6F2] hover:bg-[#2C344B]  border-b border-[#2C344B]"
      >
        <DynamicIcon name="linkedin" size={20} />
      </a>

      <a
        href="https://api.whatsapp.com/send?phone=573007288938&text=contactame para conocer mas acerca de mi"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center p-3 text-[#E0E6F2] hover:bg-[#2C344B] "
      >
        <DynamicIcon name="phone" size={20} />
      </a>
    </div>
  );
};
