import { HttpLibrary, RequestContext, ResponseContext } from './http';
import { from, Observable } from '../rxjsStub';

export class NodeFetchHttpLibrary implements HttpLibrary {
    public send(request: RequestContext): Observable<ResponseContext> {
        const method = request.getHttpMethod().toString();
        const body = request.getBody();

        const options: RequestInit = {
            method,
            headers: request.getHeaders(),
            signal: request.getSignal() ?? undefined,
        };

        if (body !== undefined) {
            options.body = body as string;
        }

        const result = fetch(request.getUrl(), options).then((resp) => {
            const headers: Record<string, string> = {};
            resp.headers.forEach((value: string, key: string) => {
                headers[key] = value;
            });

            const responseBody = {
                text: () => resp.text(),
                binary: () => resp.blob(),
            };

            return new ResponseContext(resp.status, headers, responseBody as any);
        });

        return from(result);
    }
}
