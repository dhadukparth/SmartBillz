import jwt, { SignOptions, VerifyErrors } from "jsonwebtoken";

export function signToken<T extends object>(
  payload: T,
  options?: SignOptions
): Promise<string> {
  const JWT_SECRET = process.env.JWT_SECRET!;
  console.log(options?.expiresIn || '1h');
  
  return new Promise((resolve, reject) => {
    jwt.sign(
      payload,
      JWT_SECRET,
      { expiresIn: options?.expiresIn ?? "1h", ...options } as SignOptions,
      (err, token) => {
        if (err || !token) return reject(err);
        resolve(token);
      }
    );
  });
}

export function verifyToken<T extends object = any>(token: string): Promise<T> {
  const JWT_SECRET = process.env.JWT_SECRET!;
  return new Promise((resolve, reject) => {
    jwt.verify(token, JWT_SECRET, (err: VerifyErrors | null, decoded) => {
      if (err || !decoded) return reject(err);
      resolve(decoded as T);
    });
  });
}
