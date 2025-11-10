import React from 'react';

import loaderImage from '@/Assests/ai_agent.webp'; // adjust path as needed
import Image from 'next/image';

const Loader = () => {
  return (
    <div className="">
      <Image src={loaderImage} alt="Loading..." className="rotating-image" />
    </div>
  );
};

export default Loader;
