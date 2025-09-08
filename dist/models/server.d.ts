declare class Server {
    private app;
    private port;
    constructor();
    listen(): void;
    router(): void;
    midlewares(): void;
    DBconet(): Promise<void>;
}
export default Server;
//# sourceMappingURL=server.d.ts.map