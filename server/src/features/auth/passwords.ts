import { argon2id, hash, verify, type HashOptions } from 'argon2';

//HashOptions	Predefined TypeScript type that defines the allowed hashing configuration

const options: HashOptions = {
  type: argon2id,
  memoryCost: 19 * 1024,
  timeCost: 2,
  parallelism: 1,
};

const dummyHash = await hash('unused-compass-placeholder', options);

export function hashPassword(password: string): Promise<string> {
  return hash(password, options);
}

export async function verifyPassword(
  password: string,
  storedHash: string | null,
): Promise<boolean> {
  const matches = await verify(storedHash ?? dummyHash, password);
  return storedHash !== null && matches;
}
