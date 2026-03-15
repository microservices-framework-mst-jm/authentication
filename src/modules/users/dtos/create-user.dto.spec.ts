import { validate } from 'class-validator';
import CreateUserDTO from './create-user.dto';

describe('CreateUserDTO validation', () => {
  it('should reject when both userName and email are provided', async () => {
    const dto = new CreateUserDTO();
    dto.firstName = 'Alice';
    dto.lastName = 'Smith';
    dto.userName = 'alice123';
    dto.email = 'alice@example.com';

    const errors = await validate(dto);
    // there should be at least one constraint violation coming from our custom validator
    expect(errors.length).toBeGreaterThan(0);
    const messages = errors
      .map((e) => (e.constraints ? Object.values(e.constraints) : []))
      .flat();
    expect(messages).toContain(
      'Either userName or email must be provided, but not both',
    );
  });

  it('should accept when only userName is provided', async () => {
    const dto = new CreateUserDTO();
    dto.firstName = 'Bob';
    dto.lastName = 'Jones';
    dto.userName = 'bobby';

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should accept when only email is provided', async () => {
    const dto = new CreateUserDTO();
    dto.firstName = 'Carol';
    dto.lastName = 'Johnson';
    dto.email = 'carol@example.com';

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });
});
