
export class Result {
  code: number;
  message: string;
  data: any;

  constructor(code: number, message: string, data: any) {
    this.code = code;
    this.message = message;
    this.data = data;
  }

  static success(data: any = null): Result {
    return new Result(200, 'success', data);
  }

  static error(message: string, code: number = 400): Result {
    return new Result(code, message, null);
  }

  static page(list: any[], total: number, page: number, pageSize: number): Result {
    return Result.success({
      list,
      total,
      page,
      pageSize,
    });
  }
}