import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  Res
} from '@nestjs/common'
import { PrismaService } from './prisma.service'
import type { Request, Response } from 'express'

@Controller()
export class AuthController {
  constructor(private prisma: PrismaService) {}

  @Post('login')
  async login(@Body() body, @Res() res: Response) {
    const { login, password } = body

    const users = await this.prisma.$queryRaw`
      SELECT * FROM users
      WHERE login = ${login} AND password = ${password}
    `
    const user = (users as any[])[0]

    if (!user) {
      return res.send({ success: false })
    }

    res.cookie(
    'user',
    JSON.stringify({
        id: user.id,
        role: user.role
    }),
    {
        httpOnly: true,
        sameSite: 'lax',
        secure: false
    }
    )

    return res.send({
      success: true,
      role: user.role
    })
  }

  // LOGOUT
  @Post('logout')
  logout(@Res() res: Response) {
    res.clearCookie('user')
    return res.send({ success: true })
  }

  // ME
  @Get('me')
  me(@Req() req: Request) {
    const cookie = req.cookies?.user

    if (!cookie) {
      return { auth: false }
    }

    try {
      const user = JSON.parse(cookie)

      return {
        auth: true,
        user
      }
    } catch {
      return { auth: false }
    }
  }

  // ADMIN
  @Get('admin')
  admin(@Req() req: Request) {
    const cookie = req.cookies?.user

    if (!cookie) {
      return { success: false }
    }

    const user = JSON.parse(cookie)

    if (Number(user.role) !== 2) {
      return { success: false }
    }

    return {
      success: true,
      testAdmin: true
    }
  }
}