import React from 'react'
import { SidebarUse } from './SidebarUse'
import DashboardContent from './DashboardContent'

const Dashboard = () => {
  return (
   <div>
    <SidebarUse children={<DashboardContent/>}/>
   </div>
    
  )
}

export default Dashboard