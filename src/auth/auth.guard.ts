import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { Request } from "express";
import { IS_PUBLIC_KEY } from "./auth.decorator";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService, private reflector: Reflector ) {} // inject jwt service

    async canActivate(context: ExecutionContext): Promise<boolean> {
        // get the public decorator
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass()
        ])

        if (isPublic) {
            return true
        }
        // get request and token
        const request = context.switchToHttp().getRequest()
        const token = this.extractTokenFromHeaders(request)

        // check if there is a token
        if (!token) {
            throw new UnauthorizedException('No access token found in headers')
        }

        // get payload from token and set user in request body
        try {
            const payload = await this.jwtService.verifyAsync(token)
            request['user'] = payload
        } catch(err) {
            throw new UnauthorizedException('Token invalid or expired')
        }

        return true
    }

    extractTokenFromHeaders(request: Request) {
        const [type, token] = request.headers.authorization?.split(' ') ?? []
        return type === 'Bearer' ? token : undefined
    }
}
