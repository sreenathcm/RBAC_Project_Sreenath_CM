import { Deserializable } from 'src/app/core/interfaces/deserializable';

export class userModel implements Deserializable {
  public id!: number;
  public firstName!: string;
  public middleName!: string;
  public lastName!: string;
  public email!: string;
  public phoneNumber!: string;
  public profilePictureUrl!: string;
  public username!: string;
  public password!: string;
  public role!: 'Admin' | 'User';
  public permissions!: permissions;

  deserialize(input: unknown): this {
    Object.assign(this, input);
    return this;
  }
}
export class permissions {
      firstName: boolean = false;
      middleName: boolean = false;
      lastName: boolean = false;
      email: boolean = false;
      phone: boolean = false;
      profilePicture: boolean = false;
      username: boolean = false;
      password: boolean = false;
}
