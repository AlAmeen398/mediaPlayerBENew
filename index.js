// creating JSON server
const jsonServer =require('json-server');

const mediaPlayerServer=jsonServer.create();
const router =jsonServer.router('db.json')
// create a middleware that process request and response
const middleware= jsonServer.defaults()
mediaPlayerServer.use(middleware)
mediaPlayerServer.use(router)
const PORT= 5000;

// running the media player server
mediaPlayerServer.listen(PORT,()=>{
    console.log(`server is running in PORT ${PORT}`);
    
})