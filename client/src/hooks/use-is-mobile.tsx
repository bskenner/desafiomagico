import { useEffect, useState } from "react";

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const isMobileDevice = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
      // iPads modernos se apresentam como "Macintosh" no user agent, mas
      // têm tela de toque — o maxTouchPoints revela que é um iPad.
      const isIpadOs = /macintosh/i.test(userAgent) && navigator.maxTouchPoints > 1;
      const isTabletDevice = isIpadOs || /ipad|android(?!.*mobile)|tablet/i.test(userAgent);
      
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const screenWidth = window.innerWidth;

      // Modo de teste: ?touch=1 na URL força o modo toque (útil para
      // verificar a interface móvel em um navegador de computador).
      const forceTouch = new URLSearchParams(window.location.search).get('touch') === '1';
      
      setIsMobile(forceTouch || (isMobileDevice && !isTabletDevice && screenWidth < 768));
      setIsTablet(isTabletDevice || (hasTouch && screenWidth >= 768 && screenWidth < 1024));
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return { 
    isMobile, 
    isTablet, 
    isTouchDevice: isMobile || isTablet,
    isDesktop: !isMobile && !isTablet
  };
}
