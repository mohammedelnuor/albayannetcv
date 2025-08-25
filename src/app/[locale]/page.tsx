'use client';
import Construction from '../components/construction';
import Department from '../components/department';
import Footar from '../components/footar';
import Headerpage from '../components/header';
import Navbar from '../components/Navbar';
import Services from '../components/Services';
 
export default function HomePage() {

  return (
    <div>
        <Navbar/>
      <Headerpage/>
      <Services/>
      <Construction/>
      <Department/>
      <Footar/>
     
    </div>
  );
}