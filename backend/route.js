import { Register } from "./module/auth/auth"

export default fucntion (app){
    app.use('/register',Register);
    
}