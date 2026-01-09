
import { Routes,Route } from 'react-router-dom';
import AppLayout from './Components/AppLayout';
import DashBoard from './Components/DashBoard';
import Members from './Components/Member/Members';
import Investments from './Components/Investments';
import Payouts from './Components/Payouts';
import ComissionCollected from './Components/ComissionCollected';
import ComissionDistributed from './Components/ComissionDIstributed';

export default function App(){
  return(
    <AppLayout>
      <Routes>
        <Route path='/' element={<DashBoard/>}/>
        <Route path='/members' element={<Members/>}/>
        <Route path='/investments' element={<Investments/>}/>
        <Route path='/payouts' element={<Payouts/>}/>
        <Route path='/comission-collected' element={<ComissionCollected/>}/>
        <Route path='/comission-distributed' element={<ComissionDistributed/>}/>
      </Routes>
    </AppLayout>
  )
}