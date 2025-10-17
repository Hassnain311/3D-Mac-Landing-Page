import React from 'react'
import { Canvas } from '@react-three/fiber'
import "./style.css";
import { Environment, OrbitControls, ScrollControls } from '@react-three/drei';
import Mac from './Mac';
const App = () => {
  return (
    <div className='w-full h-screen  font-semibold'>
      <div className='navbar line flex gap-10 pt-4 pb-2 absolute top-0 left-1/2 -translate-x-1/2'>
      {["iPhone","iPad","Mac","Airpod","ios","Services","iPhone","iPad","Mac","Airpod","ios","Services"].map(e=>(
        <a href='' className='text-white font-[500] text-sm capitalize'>{e}</a>
        ) )}
      </div>
      <div className="absolute flex flex-col items-center text-white left-1/2 top-17 -translate-x-1/2">
        <h3 className='masked text-7xl tracking-tighter font-[700]'>Macbook Pro</h3>
        <h5>Pro!</h5>
        <p className='text-center w-3/4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto ducimus repudiandae quidem ut.</p>
      </div>
      <Canvas camera={{ fov: 12, position: [0, -10, 220] }}>
        <OrbitControls />
        <Environment files={[
          'https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/4k/studio_small_09_4k.exr',
        ]} />
        <ScrollControls pages={3}>
          <Mac />
        </ScrollControls>
        {/* <mesh>
        <boxGeometry/>
      </mesh> */}

      </Canvas>
    </div>

  );
};

export default App
