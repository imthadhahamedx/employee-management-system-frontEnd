import { Routes } from '@angular/router';
import { Form } from './pages/form/form';
import { View } from './pages/view/view';

export const routes: Routes = [

    {
        path:'',
        component: Form
    },
    
    {
        path:'add',
        component: Form
    },

    {
        path:'view',
        component: View
    }
];
