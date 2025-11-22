class App{

    constructor(){
        this.middleware = [];
        this.routes = [];
    }

    use(fn){
        this.middleware.push(fn);
    }

    addRoute(){
        this.routes.push({method,path,handler});
    }
    
    get(path,handler){
        this.addRoute("GET",path,handler);
    }

    post(path,handler){
        this.addRoute("POST",path,handler);
    }

    parseBody(req){
        let body = "";
        for await(const chunk of req){
            body+=chunk;
        }
        if(!body) return null;
        try{
            return JSON.parse(body);
        }catch{
            return body;
        }
    }

    matchRoute(req){
        return this.routes.find(
            r=> r.method===req.method && r.path === req.url
        );
    }

    async handle(req,res){
        req.body = await this.parseBody(req);
        let i = 0;
        const next = ()=>{
            if(i>=this.middleware.length) return;
            const mw = this.middleware[i++];
            return mw(req,res,next);
        };
        
        await next();
        const route = this.matchRoute(req);

        if(route){
            return route.handler(req,res);
        }

        res.statusCode = 404;
        res.end("Route not found");

    }

    listen (port,callback) {
        const server = http.createServer(this.handle());
        server.listen(port,callback);
    }
}

export default App;