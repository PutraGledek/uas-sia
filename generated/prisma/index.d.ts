
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Role
 * 
 */
export type Role = $Result.DefaultSelection<Prisma.$RolePayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Akun
 * 
 */
export type Akun = $Result.DefaultSelection<Prisma.$AkunPayload>
/**
 * Model Jurnal
 * 
 */
export type Jurnal = $Result.DefaultSelection<Prisma.$JurnalPayload>
/**
 * Model BukuBesar
 * 
 */
export type BukuBesar = $Result.DefaultSelection<Prisma.$BukuBesarPayload>
/**
 * Model Supplier
 * 
 */
export type Supplier = $Result.DefaultSelection<Prisma.$SupplierPayload>
/**
 * Model PermintaanPembelian
 * 
 */
export type PermintaanPembelian = $Result.DefaultSelection<Prisma.$PermintaanPembelianPayload>
/**
 * Model PesananPembelian
 * 
 */
export type PesananPembelian = $Result.DefaultSelection<Prisma.$PesananPembelianPayload>
/**
 * Model PenerimaanBarang
 * 
 */
export type PenerimaanBarang = $Result.DefaultSelection<Prisma.$PenerimaanBarangPayload>
/**
 * Model Faktur
 * 
 */
export type Faktur = $Result.DefaultSelection<Prisma.$FakturPayload>
/**
 * Model Pembayaran
 * 
 */
export type Pembayaran = $Result.DefaultSelection<Prisma.$PembayaranPayload>
/**
 * Model ActivityLog
 * 
 */
export type ActivityLog = $Result.DefaultSelection<Prisma.$ActivityLogPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const TipePembayaran: {
  TUNAI: 'TUNAI',
  KREDIT: 'KREDIT'
};

export type TipePembayaran = (typeof TipePembayaran)[keyof typeof TipePembayaran]


export const StatusFaktur: {
  DRAFT: 'DRAFT',
  OPEN: 'OPEN',
  PAID: 'PAID',
  CANCELED: 'CANCELED'
};

export type StatusFaktur = (typeof StatusFaktur)[keyof typeof StatusFaktur]


export const LogAction: {
  CREATED: 'CREATED',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  CANCELED: 'CANCELED',
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED'
};

export type LogAction = (typeof LogAction)[keyof typeof LogAction]

}

export type TipePembayaran = $Enums.TipePembayaran

export const TipePembayaran: typeof $Enums.TipePembayaran

export type StatusFaktur = $Enums.StatusFaktur

export const StatusFaktur: typeof $Enums.StatusFaktur

export type LogAction = $Enums.LogAction

export const LogAction: typeof $Enums.LogAction

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Roles
 * const roles = await prisma.role.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Roles
   * const roles = await prisma.role.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.role`: Exposes CRUD operations for the **Role** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Roles
    * const roles = await prisma.role.findMany()
    * ```
    */
  get role(): Prisma.RoleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.akun`: Exposes CRUD operations for the **Akun** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Akuns
    * const akuns = await prisma.akun.findMany()
    * ```
    */
  get akun(): Prisma.AkunDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.jurnal`: Exposes CRUD operations for the **Jurnal** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Jurnals
    * const jurnals = await prisma.jurnal.findMany()
    * ```
    */
  get jurnal(): Prisma.JurnalDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bukuBesar`: Exposes CRUD operations for the **BukuBesar** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BukuBesars
    * const bukuBesars = await prisma.bukuBesar.findMany()
    * ```
    */
  get bukuBesar(): Prisma.BukuBesarDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.supplier`: Exposes CRUD operations for the **Supplier** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Suppliers
    * const suppliers = await prisma.supplier.findMany()
    * ```
    */
  get supplier(): Prisma.SupplierDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.permintaanPembelian`: Exposes CRUD operations for the **PermintaanPembelian** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PermintaanPembelians
    * const permintaanPembelians = await prisma.permintaanPembelian.findMany()
    * ```
    */
  get permintaanPembelian(): Prisma.PermintaanPembelianDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pesananPembelian`: Exposes CRUD operations for the **PesananPembelian** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PesananPembelians
    * const pesananPembelians = await prisma.pesananPembelian.findMany()
    * ```
    */
  get pesananPembelian(): Prisma.PesananPembelianDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.penerimaanBarang`: Exposes CRUD operations for the **PenerimaanBarang** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PenerimaanBarangs
    * const penerimaanBarangs = await prisma.penerimaanBarang.findMany()
    * ```
    */
  get penerimaanBarang(): Prisma.PenerimaanBarangDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.faktur`: Exposes CRUD operations for the **Faktur** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Fakturs
    * const fakturs = await prisma.faktur.findMany()
    * ```
    */
  get faktur(): Prisma.FakturDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pembayaran`: Exposes CRUD operations for the **Pembayaran** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Pembayarans
    * const pembayarans = await prisma.pembayaran.findMany()
    * ```
    */
  get pembayaran(): Prisma.PembayaranDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.activityLog`: Exposes CRUD operations for the **ActivityLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ActivityLogs
    * const activityLogs = await prisma.activityLog.findMany()
    * ```
    */
  get activityLog(): Prisma.ActivityLogDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.0
   * Query Engine version: 2ba551f319ab1df4bc874a89965d8b3641056773
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Role: 'Role',
    User: 'User',
    Akun: 'Akun',
    Jurnal: 'Jurnal',
    BukuBesar: 'BukuBesar',
    Supplier: 'Supplier',
    PermintaanPembelian: 'PermintaanPembelian',
    PesananPembelian: 'PesananPembelian',
    PenerimaanBarang: 'PenerimaanBarang',
    Faktur: 'Faktur',
    Pembayaran: 'Pembayaran',
    ActivityLog: 'ActivityLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "role" | "user" | "akun" | "jurnal" | "bukuBesar" | "supplier" | "permintaanPembelian" | "pesananPembelian" | "penerimaanBarang" | "faktur" | "pembayaran" | "activityLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Role: {
        payload: Prisma.$RolePayload<ExtArgs>
        fields: Prisma.RoleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RoleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RoleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findFirst: {
            args: Prisma.RoleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RoleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findMany: {
            args: Prisma.RoleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          create: {
            args: Prisma.RoleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          createMany: {
            args: Prisma.RoleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RoleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          delete: {
            args: Prisma.RoleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          update: {
            args: Prisma.RoleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          deleteMany: {
            args: Prisma.RoleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RoleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RoleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          upsert: {
            args: Prisma.RoleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          aggregate: {
            args: Prisma.RoleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRole>
          }
          groupBy: {
            args: Prisma.RoleGroupByArgs<ExtArgs>
            result: $Utils.Optional<RoleGroupByOutputType>[]
          }
          count: {
            args: Prisma.RoleCountArgs<ExtArgs>
            result: $Utils.Optional<RoleCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Akun: {
        payload: Prisma.$AkunPayload<ExtArgs>
        fields: Prisma.AkunFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AkunFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AkunFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          findFirst: {
            args: Prisma.AkunFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AkunFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          findMany: {
            args: Prisma.AkunFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>[]
          }
          create: {
            args: Prisma.AkunCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          createMany: {
            args: Prisma.AkunCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AkunCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>[]
          }
          delete: {
            args: Prisma.AkunDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          update: {
            args: Prisma.AkunUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          deleteMany: {
            args: Prisma.AkunDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AkunUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AkunUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>[]
          }
          upsert: {
            args: Prisma.AkunUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          aggregate: {
            args: Prisma.AkunAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAkun>
          }
          groupBy: {
            args: Prisma.AkunGroupByArgs<ExtArgs>
            result: $Utils.Optional<AkunGroupByOutputType>[]
          }
          count: {
            args: Prisma.AkunCountArgs<ExtArgs>
            result: $Utils.Optional<AkunCountAggregateOutputType> | number
          }
        }
      }
      Jurnal: {
        payload: Prisma.$JurnalPayload<ExtArgs>
        fields: Prisma.JurnalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.JurnalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.JurnalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalPayload>
          }
          findFirst: {
            args: Prisma.JurnalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.JurnalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalPayload>
          }
          findMany: {
            args: Prisma.JurnalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalPayload>[]
          }
          create: {
            args: Prisma.JurnalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalPayload>
          }
          createMany: {
            args: Prisma.JurnalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.JurnalCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalPayload>[]
          }
          delete: {
            args: Prisma.JurnalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalPayload>
          }
          update: {
            args: Prisma.JurnalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalPayload>
          }
          deleteMany: {
            args: Prisma.JurnalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.JurnalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.JurnalUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalPayload>[]
          }
          upsert: {
            args: Prisma.JurnalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalPayload>
          }
          aggregate: {
            args: Prisma.JurnalAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateJurnal>
          }
          groupBy: {
            args: Prisma.JurnalGroupByArgs<ExtArgs>
            result: $Utils.Optional<JurnalGroupByOutputType>[]
          }
          count: {
            args: Prisma.JurnalCountArgs<ExtArgs>
            result: $Utils.Optional<JurnalCountAggregateOutputType> | number
          }
        }
      }
      BukuBesar: {
        payload: Prisma.$BukuBesarPayload<ExtArgs>
        fields: Prisma.BukuBesarFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BukuBesarFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BukuBesarPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BukuBesarFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BukuBesarPayload>
          }
          findFirst: {
            args: Prisma.BukuBesarFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BukuBesarPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BukuBesarFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BukuBesarPayload>
          }
          findMany: {
            args: Prisma.BukuBesarFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BukuBesarPayload>[]
          }
          create: {
            args: Prisma.BukuBesarCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BukuBesarPayload>
          }
          createMany: {
            args: Prisma.BukuBesarCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BukuBesarCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BukuBesarPayload>[]
          }
          delete: {
            args: Prisma.BukuBesarDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BukuBesarPayload>
          }
          update: {
            args: Prisma.BukuBesarUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BukuBesarPayload>
          }
          deleteMany: {
            args: Prisma.BukuBesarDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BukuBesarUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BukuBesarUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BukuBesarPayload>[]
          }
          upsert: {
            args: Prisma.BukuBesarUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BukuBesarPayload>
          }
          aggregate: {
            args: Prisma.BukuBesarAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBukuBesar>
          }
          groupBy: {
            args: Prisma.BukuBesarGroupByArgs<ExtArgs>
            result: $Utils.Optional<BukuBesarGroupByOutputType>[]
          }
          count: {
            args: Prisma.BukuBesarCountArgs<ExtArgs>
            result: $Utils.Optional<BukuBesarCountAggregateOutputType> | number
          }
        }
      }
      Supplier: {
        payload: Prisma.$SupplierPayload<ExtArgs>
        fields: Prisma.SupplierFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SupplierFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SupplierFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          findFirst: {
            args: Prisma.SupplierFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SupplierFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          findMany: {
            args: Prisma.SupplierFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>[]
          }
          create: {
            args: Prisma.SupplierCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          createMany: {
            args: Prisma.SupplierCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SupplierCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>[]
          }
          delete: {
            args: Prisma.SupplierDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          update: {
            args: Prisma.SupplierUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          deleteMany: {
            args: Prisma.SupplierDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SupplierUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SupplierUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>[]
          }
          upsert: {
            args: Prisma.SupplierUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          aggregate: {
            args: Prisma.SupplierAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSupplier>
          }
          groupBy: {
            args: Prisma.SupplierGroupByArgs<ExtArgs>
            result: $Utils.Optional<SupplierGroupByOutputType>[]
          }
          count: {
            args: Prisma.SupplierCountArgs<ExtArgs>
            result: $Utils.Optional<SupplierCountAggregateOutputType> | number
          }
        }
      }
      PermintaanPembelian: {
        payload: Prisma.$PermintaanPembelianPayload<ExtArgs>
        fields: Prisma.PermintaanPembelianFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PermintaanPembelianFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PermintaanPembelianPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PermintaanPembelianFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PermintaanPembelianPayload>
          }
          findFirst: {
            args: Prisma.PermintaanPembelianFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PermintaanPembelianPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PermintaanPembelianFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PermintaanPembelianPayload>
          }
          findMany: {
            args: Prisma.PermintaanPembelianFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PermintaanPembelianPayload>[]
          }
          create: {
            args: Prisma.PermintaanPembelianCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PermintaanPembelianPayload>
          }
          createMany: {
            args: Prisma.PermintaanPembelianCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PermintaanPembelianCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PermintaanPembelianPayload>[]
          }
          delete: {
            args: Prisma.PermintaanPembelianDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PermintaanPembelianPayload>
          }
          update: {
            args: Prisma.PermintaanPembelianUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PermintaanPembelianPayload>
          }
          deleteMany: {
            args: Prisma.PermintaanPembelianDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PermintaanPembelianUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PermintaanPembelianUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PermintaanPembelianPayload>[]
          }
          upsert: {
            args: Prisma.PermintaanPembelianUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PermintaanPembelianPayload>
          }
          aggregate: {
            args: Prisma.PermintaanPembelianAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePermintaanPembelian>
          }
          groupBy: {
            args: Prisma.PermintaanPembelianGroupByArgs<ExtArgs>
            result: $Utils.Optional<PermintaanPembelianGroupByOutputType>[]
          }
          count: {
            args: Prisma.PermintaanPembelianCountArgs<ExtArgs>
            result: $Utils.Optional<PermintaanPembelianCountAggregateOutputType> | number
          }
        }
      }
      PesananPembelian: {
        payload: Prisma.$PesananPembelianPayload<ExtArgs>
        fields: Prisma.PesananPembelianFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PesananPembelianFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PesananPembelianPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PesananPembelianFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PesananPembelianPayload>
          }
          findFirst: {
            args: Prisma.PesananPembelianFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PesananPembelianPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PesananPembelianFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PesananPembelianPayload>
          }
          findMany: {
            args: Prisma.PesananPembelianFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PesananPembelianPayload>[]
          }
          create: {
            args: Prisma.PesananPembelianCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PesananPembelianPayload>
          }
          createMany: {
            args: Prisma.PesananPembelianCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PesananPembelianCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PesananPembelianPayload>[]
          }
          delete: {
            args: Prisma.PesananPembelianDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PesananPembelianPayload>
          }
          update: {
            args: Prisma.PesananPembelianUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PesananPembelianPayload>
          }
          deleteMany: {
            args: Prisma.PesananPembelianDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PesananPembelianUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PesananPembelianUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PesananPembelianPayload>[]
          }
          upsert: {
            args: Prisma.PesananPembelianUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PesananPembelianPayload>
          }
          aggregate: {
            args: Prisma.PesananPembelianAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePesananPembelian>
          }
          groupBy: {
            args: Prisma.PesananPembelianGroupByArgs<ExtArgs>
            result: $Utils.Optional<PesananPembelianGroupByOutputType>[]
          }
          count: {
            args: Prisma.PesananPembelianCountArgs<ExtArgs>
            result: $Utils.Optional<PesananPembelianCountAggregateOutputType> | number
          }
        }
      }
      PenerimaanBarang: {
        payload: Prisma.$PenerimaanBarangPayload<ExtArgs>
        fields: Prisma.PenerimaanBarangFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PenerimaanBarangFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PenerimaanBarangPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PenerimaanBarangFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PenerimaanBarangPayload>
          }
          findFirst: {
            args: Prisma.PenerimaanBarangFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PenerimaanBarangPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PenerimaanBarangFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PenerimaanBarangPayload>
          }
          findMany: {
            args: Prisma.PenerimaanBarangFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PenerimaanBarangPayload>[]
          }
          create: {
            args: Prisma.PenerimaanBarangCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PenerimaanBarangPayload>
          }
          createMany: {
            args: Prisma.PenerimaanBarangCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PenerimaanBarangCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PenerimaanBarangPayload>[]
          }
          delete: {
            args: Prisma.PenerimaanBarangDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PenerimaanBarangPayload>
          }
          update: {
            args: Prisma.PenerimaanBarangUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PenerimaanBarangPayload>
          }
          deleteMany: {
            args: Prisma.PenerimaanBarangDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PenerimaanBarangUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PenerimaanBarangUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PenerimaanBarangPayload>[]
          }
          upsert: {
            args: Prisma.PenerimaanBarangUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PenerimaanBarangPayload>
          }
          aggregate: {
            args: Prisma.PenerimaanBarangAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePenerimaanBarang>
          }
          groupBy: {
            args: Prisma.PenerimaanBarangGroupByArgs<ExtArgs>
            result: $Utils.Optional<PenerimaanBarangGroupByOutputType>[]
          }
          count: {
            args: Prisma.PenerimaanBarangCountArgs<ExtArgs>
            result: $Utils.Optional<PenerimaanBarangCountAggregateOutputType> | number
          }
        }
      }
      Faktur: {
        payload: Prisma.$FakturPayload<ExtArgs>
        fields: Prisma.FakturFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FakturFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakturPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FakturFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakturPayload>
          }
          findFirst: {
            args: Prisma.FakturFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakturPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FakturFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakturPayload>
          }
          findMany: {
            args: Prisma.FakturFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakturPayload>[]
          }
          create: {
            args: Prisma.FakturCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakturPayload>
          }
          createMany: {
            args: Prisma.FakturCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FakturCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakturPayload>[]
          }
          delete: {
            args: Prisma.FakturDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakturPayload>
          }
          update: {
            args: Prisma.FakturUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakturPayload>
          }
          deleteMany: {
            args: Prisma.FakturDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FakturUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FakturUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakturPayload>[]
          }
          upsert: {
            args: Prisma.FakturUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakturPayload>
          }
          aggregate: {
            args: Prisma.FakturAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFaktur>
          }
          groupBy: {
            args: Prisma.FakturGroupByArgs<ExtArgs>
            result: $Utils.Optional<FakturGroupByOutputType>[]
          }
          count: {
            args: Prisma.FakturCountArgs<ExtArgs>
            result: $Utils.Optional<FakturCountAggregateOutputType> | number
          }
        }
      }
      Pembayaran: {
        payload: Prisma.$PembayaranPayload<ExtArgs>
        fields: Prisma.PembayaranFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PembayaranFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PembayaranPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PembayaranFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PembayaranPayload>
          }
          findFirst: {
            args: Prisma.PembayaranFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PembayaranPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PembayaranFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PembayaranPayload>
          }
          findMany: {
            args: Prisma.PembayaranFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PembayaranPayload>[]
          }
          create: {
            args: Prisma.PembayaranCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PembayaranPayload>
          }
          createMany: {
            args: Prisma.PembayaranCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PembayaranCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PembayaranPayload>[]
          }
          delete: {
            args: Prisma.PembayaranDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PembayaranPayload>
          }
          update: {
            args: Prisma.PembayaranUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PembayaranPayload>
          }
          deleteMany: {
            args: Prisma.PembayaranDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PembayaranUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PembayaranUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PembayaranPayload>[]
          }
          upsert: {
            args: Prisma.PembayaranUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PembayaranPayload>
          }
          aggregate: {
            args: Prisma.PembayaranAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePembayaran>
          }
          groupBy: {
            args: Prisma.PembayaranGroupByArgs<ExtArgs>
            result: $Utils.Optional<PembayaranGroupByOutputType>[]
          }
          count: {
            args: Prisma.PembayaranCountArgs<ExtArgs>
            result: $Utils.Optional<PembayaranCountAggregateOutputType> | number
          }
        }
      }
      ActivityLog: {
        payload: Prisma.$ActivityLogPayload<ExtArgs>
        fields: Prisma.ActivityLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ActivityLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ActivityLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          findFirst: {
            args: Prisma.ActivityLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ActivityLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          findMany: {
            args: Prisma.ActivityLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>[]
          }
          create: {
            args: Prisma.ActivityLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          createMany: {
            args: Prisma.ActivityLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ActivityLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>[]
          }
          delete: {
            args: Prisma.ActivityLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          update: {
            args: Prisma.ActivityLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          deleteMany: {
            args: Prisma.ActivityLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ActivityLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ActivityLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>[]
          }
          upsert: {
            args: Prisma.ActivityLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          aggregate: {
            args: Prisma.ActivityLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateActivityLog>
          }
          groupBy: {
            args: Prisma.ActivityLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<ActivityLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.ActivityLogCountArgs<ExtArgs>
            result: $Utils.Optional<ActivityLogCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    role?: RoleOmit
    user?: UserOmit
    akun?: AkunOmit
    jurnal?: JurnalOmit
    bukuBesar?: BukuBesarOmit
    supplier?: SupplierOmit
    permintaanPembelian?: PermintaanPembelianOmit
    pesananPembelian?: PesananPembelianOmit
    penerimaanBarang?: PenerimaanBarangOmit
    faktur?: FakturOmit
    pembayaran?: PembayaranOmit
    activityLog?: ActivityLogOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type RoleCountOutputType
   */

  export type RoleCountOutputType = {
    users: number
  }

  export type RoleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | RoleCountOutputTypeCountUsersArgs
  }

  // Custom InputTypes
  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoleCountOutputType
     */
    select?: RoleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }


  /**
   * Count Type AkunCountOutputType
   */

  export type AkunCountOutputType = {
    buku_besar: number
    jurnal: number
    pesanan_pembelian: number
  }

  export type AkunCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buku_besar?: boolean | AkunCountOutputTypeCountBuku_besarArgs
    jurnal?: boolean | AkunCountOutputTypeCountJurnalArgs
    pesanan_pembelian?: boolean | AkunCountOutputTypeCountPesanan_pembelianArgs
  }

  // Custom InputTypes
  /**
   * AkunCountOutputType without action
   */
  export type AkunCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AkunCountOutputType
     */
    select?: AkunCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AkunCountOutputType without action
   */
  export type AkunCountOutputTypeCountBuku_besarArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BukuBesarWhereInput
  }

  /**
   * AkunCountOutputType without action
   */
  export type AkunCountOutputTypeCountJurnalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JurnalWhereInput
  }

  /**
   * AkunCountOutputType without action
   */
  export type AkunCountOutputTypeCountPesanan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PesananPembelianWhereInput
  }


  /**
   * Count Type SupplierCountOutputType
   */

  export type SupplierCountOutputType = {
    buku_besars: number
    jurnals: number
    pesanan_pembelian: number
    permintaanPembelian: number
    faktur: number
    pembayaran: number
  }

  export type SupplierCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buku_besars?: boolean | SupplierCountOutputTypeCountBuku_besarsArgs
    jurnals?: boolean | SupplierCountOutputTypeCountJurnalsArgs
    pesanan_pembelian?: boolean | SupplierCountOutputTypeCountPesanan_pembelianArgs
    permintaanPembelian?: boolean | SupplierCountOutputTypeCountPermintaanPembelianArgs
    faktur?: boolean | SupplierCountOutputTypeCountFakturArgs
    pembayaran?: boolean | SupplierCountOutputTypeCountPembayaranArgs
  }

  // Custom InputTypes
  /**
   * SupplierCountOutputType without action
   */
  export type SupplierCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplierCountOutputType
     */
    select?: SupplierCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SupplierCountOutputType without action
   */
  export type SupplierCountOutputTypeCountBuku_besarsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BukuBesarWhereInput
  }

  /**
   * SupplierCountOutputType without action
   */
  export type SupplierCountOutputTypeCountJurnalsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JurnalWhereInput
  }

  /**
   * SupplierCountOutputType without action
   */
  export type SupplierCountOutputTypeCountPesanan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PesananPembelianWhereInput
  }

  /**
   * SupplierCountOutputType without action
   */
  export type SupplierCountOutputTypeCountPermintaanPembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PermintaanPembelianWhereInput
  }

  /**
   * SupplierCountOutputType without action
   */
  export type SupplierCountOutputTypeCountFakturArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FakturWhereInput
  }

  /**
   * SupplierCountOutputType without action
   */
  export type SupplierCountOutputTypeCountPembayaranArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PembayaranWhereInput
  }


  /**
   * Count Type PermintaanPembelianCountOutputType
   */

  export type PermintaanPembelianCountOutputType = {
    pesanan_pembelian: number
  }

  export type PermintaanPembelianCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pesanan_pembelian?: boolean | PermintaanPembelianCountOutputTypeCountPesanan_pembelianArgs
  }

  // Custom InputTypes
  /**
   * PermintaanPembelianCountOutputType without action
   */
  export type PermintaanPembelianCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelianCountOutputType
     */
    select?: PermintaanPembelianCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PermintaanPembelianCountOutputType without action
   */
  export type PermintaanPembelianCountOutputTypeCountPesanan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PesananPembelianWhereInput
  }


  /**
   * Count Type PesananPembelianCountOutputType
   */

  export type PesananPembelianCountOutputType = {
    buku_besar: number
    jurnal: number
    pembayaran: number
    penerimaan_barang: number
    faktur: number
  }

  export type PesananPembelianCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buku_besar?: boolean | PesananPembelianCountOutputTypeCountBuku_besarArgs
    jurnal?: boolean | PesananPembelianCountOutputTypeCountJurnalArgs
    pembayaran?: boolean | PesananPembelianCountOutputTypeCountPembayaranArgs
    penerimaan_barang?: boolean | PesananPembelianCountOutputTypeCountPenerimaan_barangArgs
    faktur?: boolean | PesananPembelianCountOutputTypeCountFakturArgs
  }

  // Custom InputTypes
  /**
   * PesananPembelianCountOutputType without action
   */
  export type PesananPembelianCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelianCountOutputType
     */
    select?: PesananPembelianCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PesananPembelianCountOutputType without action
   */
  export type PesananPembelianCountOutputTypeCountBuku_besarArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BukuBesarWhereInput
  }

  /**
   * PesananPembelianCountOutputType without action
   */
  export type PesananPembelianCountOutputTypeCountJurnalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JurnalWhereInput
  }

  /**
   * PesananPembelianCountOutputType without action
   */
  export type PesananPembelianCountOutputTypeCountPembayaranArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PembayaranWhereInput
  }

  /**
   * PesananPembelianCountOutputType without action
   */
  export type PesananPembelianCountOutputTypeCountPenerimaan_barangArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PenerimaanBarangWhereInput
  }

  /**
   * PesananPembelianCountOutputType without action
   */
  export type PesananPembelianCountOutputTypeCountFakturArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FakturWhereInput
  }


  /**
   * Count Type PenerimaanBarangCountOutputType
   */

  export type PenerimaanBarangCountOutputType = {
    faktur: number
  }

  export type PenerimaanBarangCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    faktur?: boolean | PenerimaanBarangCountOutputTypeCountFakturArgs
  }

  // Custom InputTypes
  /**
   * PenerimaanBarangCountOutputType without action
   */
  export type PenerimaanBarangCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarangCountOutputType
     */
    select?: PenerimaanBarangCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PenerimaanBarangCountOutputType without action
   */
  export type PenerimaanBarangCountOutputTypeCountFakturArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FakturWhereInput
  }


  /**
   * Count Type FakturCountOutputType
   */

  export type FakturCountOutputType = {
    pembayaran: number
    jurnal: number
    buku_besar: number
  }

  export type FakturCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pembayaran?: boolean | FakturCountOutputTypeCountPembayaranArgs
    jurnal?: boolean | FakturCountOutputTypeCountJurnalArgs
    buku_besar?: boolean | FakturCountOutputTypeCountBuku_besarArgs
  }

  // Custom InputTypes
  /**
   * FakturCountOutputType without action
   */
  export type FakturCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FakturCountOutputType
     */
    select?: FakturCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FakturCountOutputType without action
   */
  export type FakturCountOutputTypeCountPembayaranArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PembayaranWhereInput
  }

  /**
   * FakturCountOutputType without action
   */
  export type FakturCountOutputTypeCountJurnalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JurnalWhereInput
  }

  /**
   * FakturCountOutputType without action
   */
  export type FakturCountOutputTypeCountBuku_besarArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BukuBesarWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Role
   */

  export type AggregateRole = {
    _count: RoleCountAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  export type RoleMinAggregateOutputType = {
    id: string | null
    name: string | null
    created_at: Date | null
  }

  export type RoleMaxAggregateOutputType = {
    id: string | null
    name: string | null
    created_at: Date | null
  }

  export type RoleCountAggregateOutputType = {
    id: number
    name: number
    created_at: number
    _all: number
  }


  export type RoleMinAggregateInputType = {
    id?: true
    name?: true
    created_at?: true
  }

  export type RoleMaxAggregateInputType = {
    id?: true
    name?: true
    created_at?: true
  }

  export type RoleCountAggregateInputType = {
    id?: true
    name?: true
    created_at?: true
    _all?: true
  }

  export type RoleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Role to aggregate.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Roles
    **/
    _count?: true | RoleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RoleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RoleMaxAggregateInputType
  }

  export type GetRoleAggregateType<T extends RoleAggregateArgs> = {
        [P in keyof T & keyof AggregateRole]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRole[P]>
      : GetScalarType<T[P], AggregateRole[P]>
  }




  export type RoleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoleWhereInput
    orderBy?: RoleOrderByWithAggregationInput | RoleOrderByWithAggregationInput[]
    by: RoleScalarFieldEnum[] | RoleScalarFieldEnum
    having?: RoleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RoleCountAggregateInputType | true
    _min?: RoleMinAggregateInputType
    _max?: RoleMaxAggregateInputType
  }

  export type RoleGroupByOutputType = {
    id: string
    name: string
    created_at: Date
    _count: RoleCountAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  type GetRoleGroupByPayload<T extends RoleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RoleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RoleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RoleGroupByOutputType[P]>
            : GetScalarType<T[P], RoleGroupByOutputType[P]>
        }
      >
    >


  export type RoleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    created_at?: boolean
    users?: boolean | Role$usersArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["role"]>

  export type RoleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["role"]>

  export type RoleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["role"]>

  export type RoleSelectScalar = {
    id?: boolean
    name?: boolean
    created_at?: boolean
  }

  export type RoleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "created_at", ExtArgs["result"]["role"]>
  export type RoleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | Role$usersArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RoleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type RoleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RolePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Role"
    objects: {
      users: Prisma.$UserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      created_at: Date
    }, ExtArgs["result"]["role"]>
    composites: {}
  }

  type RoleGetPayload<S extends boolean | null | undefined | RoleDefaultArgs> = $Result.GetResult<Prisma.$RolePayload, S>

  type RoleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RoleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RoleCountAggregateInputType | true
    }

  export interface RoleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Role'], meta: { name: 'Role' } }
    /**
     * Find zero or one Role that matches the filter.
     * @param {RoleFindUniqueArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RoleFindUniqueArgs>(args: SelectSubset<T, RoleFindUniqueArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Role that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RoleFindUniqueOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RoleFindUniqueOrThrowArgs>(args: SelectSubset<T, RoleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RoleFindFirstArgs>(args?: SelectSubset<T, RoleFindFirstArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RoleFindFirstOrThrowArgs>(args?: SelectSubset<T, RoleFindFirstOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Roles
     * const roles = await prisma.role.findMany()
     * 
     * // Get first 10 Roles
     * const roles = await prisma.role.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const roleWithIdOnly = await prisma.role.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RoleFindManyArgs>(args?: SelectSubset<T, RoleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Role.
     * @param {RoleCreateArgs} args - Arguments to create a Role.
     * @example
     * // Create one Role
     * const Role = await prisma.role.create({
     *   data: {
     *     // ... data to create a Role
     *   }
     * })
     * 
     */
    create<T extends RoleCreateArgs>(args: SelectSubset<T, RoleCreateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Roles.
     * @param {RoleCreateManyArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RoleCreateManyArgs>(args?: SelectSubset<T, RoleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Roles and returns the data saved in the database.
     * @param {RoleCreateManyAndReturnArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Roles and only return the `id`
     * const roleWithIdOnly = await prisma.role.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RoleCreateManyAndReturnArgs>(args?: SelectSubset<T, RoleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Role.
     * @param {RoleDeleteArgs} args - Arguments to delete one Role.
     * @example
     * // Delete one Role
     * const Role = await prisma.role.delete({
     *   where: {
     *     // ... filter to delete one Role
     *   }
     * })
     * 
     */
    delete<T extends RoleDeleteArgs>(args: SelectSubset<T, RoleDeleteArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Role.
     * @param {RoleUpdateArgs} args - Arguments to update one Role.
     * @example
     * // Update one Role
     * const role = await prisma.role.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RoleUpdateArgs>(args: SelectSubset<T, RoleUpdateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Roles.
     * @param {RoleDeleteManyArgs} args - Arguments to filter Roles to delete.
     * @example
     * // Delete a few Roles
     * const { count } = await prisma.role.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RoleDeleteManyArgs>(args?: SelectSubset<T, RoleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RoleUpdateManyArgs>(args: SelectSubset<T, RoleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles and returns the data updated in the database.
     * @param {RoleUpdateManyAndReturnArgs} args - Arguments to update many Roles.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Roles and only return the `id`
     * const roleWithIdOnly = await prisma.role.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RoleUpdateManyAndReturnArgs>(args: SelectSubset<T, RoleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Role.
     * @param {RoleUpsertArgs} args - Arguments to update or create a Role.
     * @example
     * // Update or create a Role
     * const role = await prisma.role.upsert({
     *   create: {
     *     // ... data to create a Role
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Role we want to update
     *   }
     * })
     */
    upsert<T extends RoleUpsertArgs>(args: SelectSubset<T, RoleUpsertArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleCountArgs} args - Arguments to filter Roles to count.
     * @example
     * // Count the number of Roles
     * const count = await prisma.role.count({
     *   where: {
     *     // ... the filter for the Roles we want to count
     *   }
     * })
    **/
    count<T extends RoleCountArgs>(
      args?: Subset<T, RoleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RoleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RoleAggregateArgs>(args: Subset<T, RoleAggregateArgs>): Prisma.PrismaPromise<GetRoleAggregateType<T>>

    /**
     * Group by Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RoleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RoleGroupByArgs['orderBy'] }
        : { orderBy?: RoleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RoleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Role model
   */
  readonly fields: RoleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Role.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RoleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends Role$usersArgs<ExtArgs> = {}>(args?: Subset<T, Role$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Role model
   */
  interface RoleFieldRefs {
    readonly id: FieldRef<"Role", 'String'>
    readonly name: FieldRef<"Role", 'String'>
    readonly created_at: FieldRef<"Role", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Role findUnique
   */
  export type RoleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findUniqueOrThrow
   */
  export type RoleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findFirst
   */
  export type RoleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findFirstOrThrow
   */
  export type RoleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findMany
   */
  export type RoleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Roles to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role create
   */
  export type RoleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to create a Role.
     */
    data: XOR<RoleCreateInput, RoleUncheckedCreateInput>
  }

  /**
   * Role createMany
   */
  export type RoleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Roles.
     */
    data: RoleCreateManyInput | RoleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Role createManyAndReturn
   */
  export type RoleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * The data used to create many Roles.
     */
    data: RoleCreateManyInput | RoleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Role update
   */
  export type RoleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to update a Role.
     */
    data: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
    /**
     * Choose, which Role to update.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role updateMany
   */
  export type RoleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Roles.
     */
    data: XOR<RoleUpdateManyMutationInput, RoleUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to update.
     */
    limit?: number
  }

  /**
   * Role updateManyAndReturn
   */
  export type RoleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * The data used to update Roles.
     */
    data: XOR<RoleUpdateManyMutationInput, RoleUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to update.
     */
    limit?: number
  }

  /**
   * Role upsert
   */
  export type RoleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The filter to search for the Role to update in case it exists.
     */
    where: RoleWhereUniqueInput
    /**
     * In case the Role found by the `where` argument doesn't exist, create a new Role with this data.
     */
    create: XOR<RoleCreateInput, RoleUncheckedCreateInput>
    /**
     * In case the Role was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
  }

  /**
   * Role delete
   */
  export type RoleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter which Role to delete.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role deleteMany
   */
  export type RoleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Roles to delete
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to delete.
     */
    limit?: number
  }

  /**
   * Role.users
   */
  export type Role$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Role without action
   */
  export type RoleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    id_role: string | null
    created_at: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    id_role: string | null
    created_at: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    password: number
    id_role: number
    created_at: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    id_role?: true
    created_at?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    id_role?: true
    created_at?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    id_role?: true
    created_at?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string
    email: string
    password: string
    id_role: string | null
    created_at: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    id_role?: boolean
    created_at?: boolean
    role?: boolean | User$roleArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    id_role?: boolean
    created_at?: boolean
    role?: boolean | User$roleArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    id_role?: boolean
    created_at?: boolean
    role?: boolean | User$roleArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    id_role?: boolean
    created_at?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "password" | "id_role" | "created_at", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | User$roleArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | User$roleArgs<ExtArgs>
  }
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | User$roleArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      role: Prisma.$RolePayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      email: string
      password: string
      id_role: string | null
      created_at: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    role<T extends User$roleArgs<ExtArgs> = {}>(args?: Subset<T, User$roleArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly id_role: FieldRef<"User", 'String'>
    readonly created_at: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.role
   */
  export type User$roleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    where?: RoleWhereInput
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Akun
   */

  export type AggregateAkun = {
    _count: AkunCountAggregateOutputType | null
    _avg: AkunAvgAggregateOutputType | null
    _sum: AkunSumAggregateOutputType | null
    _min: AkunMinAggregateOutputType | null
    _max: AkunMaxAggregateOutputType | null
  }

  export type AkunAvgAggregateOutputType = {
    total: number | null
  }

  export type AkunSumAggregateOutputType = {
    total: number | null
  }

  export type AkunMinAggregateOutputType = {
    id: string | null
    kode: string | null
    nama: string | null
    total: number | null
    created_at: Date | null
    deleted_at: Date | null
  }

  export type AkunMaxAggregateOutputType = {
    id: string | null
    kode: string | null
    nama: string | null
    total: number | null
    created_at: Date | null
    deleted_at: Date | null
  }

  export type AkunCountAggregateOutputType = {
    id: number
    kode: number
    nama: number
    total: number
    created_at: number
    deleted_at: number
    _all: number
  }


  export type AkunAvgAggregateInputType = {
    total?: true
  }

  export type AkunSumAggregateInputType = {
    total?: true
  }

  export type AkunMinAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    total?: true
    created_at?: true
    deleted_at?: true
  }

  export type AkunMaxAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    total?: true
    created_at?: true
    deleted_at?: true
  }

  export type AkunCountAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    total?: true
    created_at?: true
    deleted_at?: true
    _all?: true
  }

  export type AkunAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Akun to aggregate.
     */
    where?: AkunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Akuns to fetch.
     */
    orderBy?: AkunOrderByWithRelationInput | AkunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AkunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Akuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Akuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Akuns
    **/
    _count?: true | AkunCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AkunAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AkunSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AkunMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AkunMaxAggregateInputType
  }

  export type GetAkunAggregateType<T extends AkunAggregateArgs> = {
        [P in keyof T & keyof AggregateAkun]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAkun[P]>
      : GetScalarType<T[P], AggregateAkun[P]>
  }




  export type AkunGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AkunWhereInput
    orderBy?: AkunOrderByWithAggregationInput | AkunOrderByWithAggregationInput[]
    by: AkunScalarFieldEnum[] | AkunScalarFieldEnum
    having?: AkunScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AkunCountAggregateInputType | true
    _avg?: AkunAvgAggregateInputType
    _sum?: AkunSumAggregateInputType
    _min?: AkunMinAggregateInputType
    _max?: AkunMaxAggregateInputType
  }

  export type AkunGroupByOutputType = {
    id: string
    kode: string
    nama: string
    total: number
    created_at: Date
    deleted_at: Date | null
    _count: AkunCountAggregateOutputType | null
    _avg: AkunAvgAggregateOutputType | null
    _sum: AkunSumAggregateOutputType | null
    _min: AkunMinAggregateOutputType | null
    _max: AkunMaxAggregateOutputType | null
  }

  type GetAkunGroupByPayload<T extends AkunGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AkunGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AkunGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AkunGroupByOutputType[P]>
            : GetScalarType<T[P], AkunGroupByOutputType[P]>
        }
      >
    >


  export type AkunSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    total?: boolean
    created_at?: boolean
    deleted_at?: boolean
    buku_besar?: boolean | Akun$buku_besarArgs<ExtArgs>
    jurnal?: boolean | Akun$jurnalArgs<ExtArgs>
    pesanan_pembelian?: boolean | Akun$pesanan_pembelianArgs<ExtArgs>
    _count?: boolean | AkunCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["akun"]>

  export type AkunSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    total?: boolean
    created_at?: boolean
    deleted_at?: boolean
  }, ExtArgs["result"]["akun"]>

  export type AkunSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    total?: boolean
    created_at?: boolean
    deleted_at?: boolean
  }, ExtArgs["result"]["akun"]>

  export type AkunSelectScalar = {
    id?: boolean
    kode?: boolean
    nama?: boolean
    total?: boolean
    created_at?: boolean
    deleted_at?: boolean
  }

  export type AkunOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "kode" | "nama" | "total" | "created_at" | "deleted_at", ExtArgs["result"]["akun"]>
  export type AkunInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buku_besar?: boolean | Akun$buku_besarArgs<ExtArgs>
    jurnal?: boolean | Akun$jurnalArgs<ExtArgs>
    pesanan_pembelian?: boolean | Akun$pesanan_pembelianArgs<ExtArgs>
    _count?: boolean | AkunCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AkunIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AkunIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AkunPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Akun"
    objects: {
      buku_besar: Prisma.$BukuBesarPayload<ExtArgs>[]
      jurnal: Prisma.$JurnalPayload<ExtArgs>[]
      pesanan_pembelian: Prisma.$PesananPembelianPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      kode: string
      nama: string
      total: number
      created_at: Date
      deleted_at: Date | null
    }, ExtArgs["result"]["akun"]>
    composites: {}
  }

  type AkunGetPayload<S extends boolean | null | undefined | AkunDefaultArgs> = $Result.GetResult<Prisma.$AkunPayload, S>

  type AkunCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AkunFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AkunCountAggregateInputType | true
    }

  export interface AkunDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Akun'], meta: { name: 'Akun' } }
    /**
     * Find zero or one Akun that matches the filter.
     * @param {AkunFindUniqueArgs} args - Arguments to find a Akun
     * @example
     * // Get one Akun
     * const akun = await prisma.akun.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AkunFindUniqueArgs>(args: SelectSubset<T, AkunFindUniqueArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Akun that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AkunFindUniqueOrThrowArgs} args - Arguments to find a Akun
     * @example
     * // Get one Akun
     * const akun = await prisma.akun.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AkunFindUniqueOrThrowArgs>(args: SelectSubset<T, AkunFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Akun that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunFindFirstArgs} args - Arguments to find a Akun
     * @example
     * // Get one Akun
     * const akun = await prisma.akun.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AkunFindFirstArgs>(args?: SelectSubset<T, AkunFindFirstArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Akun that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunFindFirstOrThrowArgs} args - Arguments to find a Akun
     * @example
     * // Get one Akun
     * const akun = await prisma.akun.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AkunFindFirstOrThrowArgs>(args?: SelectSubset<T, AkunFindFirstOrThrowArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Akuns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Akuns
     * const akuns = await prisma.akun.findMany()
     * 
     * // Get first 10 Akuns
     * const akuns = await prisma.akun.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const akunWithIdOnly = await prisma.akun.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AkunFindManyArgs>(args?: SelectSubset<T, AkunFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Akun.
     * @param {AkunCreateArgs} args - Arguments to create a Akun.
     * @example
     * // Create one Akun
     * const Akun = await prisma.akun.create({
     *   data: {
     *     // ... data to create a Akun
     *   }
     * })
     * 
     */
    create<T extends AkunCreateArgs>(args: SelectSubset<T, AkunCreateArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Akuns.
     * @param {AkunCreateManyArgs} args - Arguments to create many Akuns.
     * @example
     * // Create many Akuns
     * const akun = await prisma.akun.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AkunCreateManyArgs>(args?: SelectSubset<T, AkunCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Akuns and returns the data saved in the database.
     * @param {AkunCreateManyAndReturnArgs} args - Arguments to create many Akuns.
     * @example
     * // Create many Akuns
     * const akun = await prisma.akun.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Akuns and only return the `id`
     * const akunWithIdOnly = await prisma.akun.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AkunCreateManyAndReturnArgs>(args?: SelectSubset<T, AkunCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Akun.
     * @param {AkunDeleteArgs} args - Arguments to delete one Akun.
     * @example
     * // Delete one Akun
     * const Akun = await prisma.akun.delete({
     *   where: {
     *     // ... filter to delete one Akun
     *   }
     * })
     * 
     */
    delete<T extends AkunDeleteArgs>(args: SelectSubset<T, AkunDeleteArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Akun.
     * @param {AkunUpdateArgs} args - Arguments to update one Akun.
     * @example
     * // Update one Akun
     * const akun = await prisma.akun.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AkunUpdateArgs>(args: SelectSubset<T, AkunUpdateArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Akuns.
     * @param {AkunDeleteManyArgs} args - Arguments to filter Akuns to delete.
     * @example
     * // Delete a few Akuns
     * const { count } = await prisma.akun.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AkunDeleteManyArgs>(args?: SelectSubset<T, AkunDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Akuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Akuns
     * const akun = await prisma.akun.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AkunUpdateManyArgs>(args: SelectSubset<T, AkunUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Akuns and returns the data updated in the database.
     * @param {AkunUpdateManyAndReturnArgs} args - Arguments to update many Akuns.
     * @example
     * // Update many Akuns
     * const akun = await prisma.akun.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Akuns and only return the `id`
     * const akunWithIdOnly = await prisma.akun.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AkunUpdateManyAndReturnArgs>(args: SelectSubset<T, AkunUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Akun.
     * @param {AkunUpsertArgs} args - Arguments to update or create a Akun.
     * @example
     * // Update or create a Akun
     * const akun = await prisma.akun.upsert({
     *   create: {
     *     // ... data to create a Akun
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Akun we want to update
     *   }
     * })
     */
    upsert<T extends AkunUpsertArgs>(args: SelectSubset<T, AkunUpsertArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Akuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunCountArgs} args - Arguments to filter Akuns to count.
     * @example
     * // Count the number of Akuns
     * const count = await prisma.akun.count({
     *   where: {
     *     // ... the filter for the Akuns we want to count
     *   }
     * })
    **/
    count<T extends AkunCountArgs>(
      args?: Subset<T, AkunCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AkunCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Akun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AkunAggregateArgs>(args: Subset<T, AkunAggregateArgs>): Prisma.PrismaPromise<GetAkunAggregateType<T>>

    /**
     * Group by Akun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AkunGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AkunGroupByArgs['orderBy'] }
        : { orderBy?: AkunGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AkunGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAkunGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Akun model
   */
  readonly fields: AkunFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Akun.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AkunClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    buku_besar<T extends Akun$buku_besarArgs<ExtArgs> = {}>(args?: Subset<T, Akun$buku_besarArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    jurnal<T extends Akun$jurnalArgs<ExtArgs> = {}>(args?: Subset<T, Akun$jurnalArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    pesanan_pembelian<T extends Akun$pesanan_pembelianArgs<ExtArgs> = {}>(args?: Subset<T, Akun$pesanan_pembelianArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Akun model
   */
  interface AkunFieldRefs {
    readonly id: FieldRef<"Akun", 'String'>
    readonly kode: FieldRef<"Akun", 'String'>
    readonly nama: FieldRef<"Akun", 'String'>
    readonly total: FieldRef<"Akun", 'Float'>
    readonly created_at: FieldRef<"Akun", 'DateTime'>
    readonly deleted_at: FieldRef<"Akun", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Akun findUnique
   */
  export type AkunFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter, which Akun to fetch.
     */
    where: AkunWhereUniqueInput
  }

  /**
   * Akun findUniqueOrThrow
   */
  export type AkunFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter, which Akun to fetch.
     */
    where: AkunWhereUniqueInput
  }

  /**
   * Akun findFirst
   */
  export type AkunFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter, which Akun to fetch.
     */
    where?: AkunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Akuns to fetch.
     */
    orderBy?: AkunOrderByWithRelationInput | AkunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Akuns.
     */
    cursor?: AkunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Akuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Akuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Akuns.
     */
    distinct?: AkunScalarFieldEnum | AkunScalarFieldEnum[]
  }

  /**
   * Akun findFirstOrThrow
   */
  export type AkunFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter, which Akun to fetch.
     */
    where?: AkunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Akuns to fetch.
     */
    orderBy?: AkunOrderByWithRelationInput | AkunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Akuns.
     */
    cursor?: AkunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Akuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Akuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Akuns.
     */
    distinct?: AkunScalarFieldEnum | AkunScalarFieldEnum[]
  }

  /**
   * Akun findMany
   */
  export type AkunFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter, which Akuns to fetch.
     */
    where?: AkunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Akuns to fetch.
     */
    orderBy?: AkunOrderByWithRelationInput | AkunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Akuns.
     */
    cursor?: AkunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Akuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Akuns.
     */
    skip?: number
    distinct?: AkunScalarFieldEnum | AkunScalarFieldEnum[]
  }

  /**
   * Akun create
   */
  export type AkunCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * The data needed to create a Akun.
     */
    data: XOR<AkunCreateInput, AkunUncheckedCreateInput>
  }

  /**
   * Akun createMany
   */
  export type AkunCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Akuns.
     */
    data: AkunCreateManyInput | AkunCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Akun createManyAndReturn
   */
  export type AkunCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * The data used to create many Akuns.
     */
    data: AkunCreateManyInput | AkunCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Akun update
   */
  export type AkunUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * The data needed to update a Akun.
     */
    data: XOR<AkunUpdateInput, AkunUncheckedUpdateInput>
    /**
     * Choose, which Akun to update.
     */
    where: AkunWhereUniqueInput
  }

  /**
   * Akun updateMany
   */
  export type AkunUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Akuns.
     */
    data: XOR<AkunUpdateManyMutationInput, AkunUncheckedUpdateManyInput>
    /**
     * Filter which Akuns to update
     */
    where?: AkunWhereInput
    /**
     * Limit how many Akuns to update.
     */
    limit?: number
  }

  /**
   * Akun updateManyAndReturn
   */
  export type AkunUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * The data used to update Akuns.
     */
    data: XOR<AkunUpdateManyMutationInput, AkunUncheckedUpdateManyInput>
    /**
     * Filter which Akuns to update
     */
    where?: AkunWhereInput
    /**
     * Limit how many Akuns to update.
     */
    limit?: number
  }

  /**
   * Akun upsert
   */
  export type AkunUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * The filter to search for the Akun to update in case it exists.
     */
    where: AkunWhereUniqueInput
    /**
     * In case the Akun found by the `where` argument doesn't exist, create a new Akun with this data.
     */
    create: XOR<AkunCreateInput, AkunUncheckedCreateInput>
    /**
     * In case the Akun was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AkunUpdateInput, AkunUncheckedUpdateInput>
  }

  /**
   * Akun delete
   */
  export type AkunDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter which Akun to delete.
     */
    where: AkunWhereUniqueInput
  }

  /**
   * Akun deleteMany
   */
  export type AkunDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Akuns to delete
     */
    where?: AkunWhereInput
    /**
     * Limit how many Akuns to delete.
     */
    limit?: number
  }

  /**
   * Akun.buku_besar
   */
  export type Akun$buku_besarArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    where?: BukuBesarWhereInput
    orderBy?: BukuBesarOrderByWithRelationInput | BukuBesarOrderByWithRelationInput[]
    cursor?: BukuBesarWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BukuBesarScalarFieldEnum | BukuBesarScalarFieldEnum[]
  }

  /**
   * Akun.jurnal
   */
  export type Akun$jurnalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    where?: JurnalWhereInput
    orderBy?: JurnalOrderByWithRelationInput | JurnalOrderByWithRelationInput[]
    cursor?: JurnalWhereUniqueInput
    take?: number
    skip?: number
    distinct?: JurnalScalarFieldEnum | JurnalScalarFieldEnum[]
  }

  /**
   * Akun.pesanan_pembelian
   */
  export type Akun$pesanan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    where?: PesananPembelianWhereInput
    orderBy?: PesananPembelianOrderByWithRelationInput | PesananPembelianOrderByWithRelationInput[]
    cursor?: PesananPembelianWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PesananPembelianScalarFieldEnum | PesananPembelianScalarFieldEnum[]
  }

  /**
   * Akun without action
   */
  export type AkunDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
  }


  /**
   * Model Jurnal
   */

  export type AggregateJurnal = {
    _count: JurnalCountAggregateOutputType | null
    _avg: JurnalAvgAggregateOutputType | null
    _sum: JurnalSumAggregateOutputType | null
    _min: JurnalMinAggregateOutputType | null
    _max: JurnalMaxAggregateOutputType | null
  }

  export type JurnalAvgAggregateOutputType = {
    debet: number | null
    kredit: number | null
  }

  export type JurnalSumAggregateOutputType = {
    debet: number | null
    kredit: number | null
  }

  export type JurnalMinAggregateOutputType = {
    id: string | null
    id_akun: string | null
    id_pesanan_pembelian: string | null
    id_hutang: string | null
    id_faktur: string | null
    nama_jurnal_umum: string | null
    debet: number | null
    kredit: number | null
    created_at: Date | null
  }

  export type JurnalMaxAggregateOutputType = {
    id: string | null
    id_akun: string | null
    id_pesanan_pembelian: string | null
    id_hutang: string | null
    id_faktur: string | null
    nama_jurnal_umum: string | null
    debet: number | null
    kredit: number | null
    created_at: Date | null
  }

  export type JurnalCountAggregateOutputType = {
    id: number
    id_akun: number
    id_pesanan_pembelian: number
    id_hutang: number
    id_faktur: number
    nama_jurnal_umum: number
    debet: number
    kredit: number
    created_at: number
    _all: number
  }


  export type JurnalAvgAggregateInputType = {
    debet?: true
    kredit?: true
  }

  export type JurnalSumAggregateInputType = {
    debet?: true
    kredit?: true
  }

  export type JurnalMinAggregateInputType = {
    id?: true
    id_akun?: true
    id_pesanan_pembelian?: true
    id_hutang?: true
    id_faktur?: true
    nama_jurnal_umum?: true
    debet?: true
    kredit?: true
    created_at?: true
  }

  export type JurnalMaxAggregateInputType = {
    id?: true
    id_akun?: true
    id_pesanan_pembelian?: true
    id_hutang?: true
    id_faktur?: true
    nama_jurnal_umum?: true
    debet?: true
    kredit?: true
    created_at?: true
  }

  export type JurnalCountAggregateInputType = {
    id?: true
    id_akun?: true
    id_pesanan_pembelian?: true
    id_hutang?: true
    id_faktur?: true
    nama_jurnal_umum?: true
    debet?: true
    kredit?: true
    created_at?: true
    _all?: true
  }

  export type JurnalAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Jurnal to aggregate.
     */
    where?: JurnalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jurnals to fetch.
     */
    orderBy?: JurnalOrderByWithRelationInput | JurnalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: JurnalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jurnals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jurnals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Jurnals
    **/
    _count?: true | JurnalCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: JurnalAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: JurnalSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: JurnalMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: JurnalMaxAggregateInputType
  }

  export type GetJurnalAggregateType<T extends JurnalAggregateArgs> = {
        [P in keyof T & keyof AggregateJurnal]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateJurnal[P]>
      : GetScalarType<T[P], AggregateJurnal[P]>
  }




  export type JurnalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JurnalWhereInput
    orderBy?: JurnalOrderByWithAggregationInput | JurnalOrderByWithAggregationInput[]
    by: JurnalScalarFieldEnum[] | JurnalScalarFieldEnum
    having?: JurnalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: JurnalCountAggregateInputType | true
    _avg?: JurnalAvgAggregateInputType
    _sum?: JurnalSumAggregateInputType
    _min?: JurnalMinAggregateInputType
    _max?: JurnalMaxAggregateInputType
  }

  export type JurnalGroupByOutputType = {
    id: string
    id_akun: string | null
    id_pesanan_pembelian: string | null
    id_hutang: string | null
    id_faktur: string | null
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at: Date
    _count: JurnalCountAggregateOutputType | null
    _avg: JurnalAvgAggregateOutputType | null
    _sum: JurnalSumAggregateOutputType | null
    _min: JurnalMinAggregateOutputType | null
    _max: JurnalMaxAggregateOutputType | null
  }

  type GetJurnalGroupByPayload<T extends JurnalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<JurnalGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof JurnalGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], JurnalGroupByOutputType[P]>
            : GetScalarType<T[P], JurnalGroupByOutputType[P]>
        }
      >
    >


  export type JurnalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_akun?: boolean
    id_pesanan_pembelian?: boolean
    id_hutang?: boolean
    id_faktur?: boolean
    nama_jurnal_umum?: boolean
    debet?: boolean
    kredit?: boolean
    created_at?: boolean
    akun?: boolean | Jurnal$akunArgs<ExtArgs>
    suppliers?: boolean | Jurnal$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | Jurnal$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Jurnal$fakturArgs<ExtArgs>
  }, ExtArgs["result"]["jurnal"]>

  export type JurnalSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_akun?: boolean
    id_pesanan_pembelian?: boolean
    id_hutang?: boolean
    id_faktur?: boolean
    nama_jurnal_umum?: boolean
    debet?: boolean
    kredit?: boolean
    created_at?: boolean
    akun?: boolean | Jurnal$akunArgs<ExtArgs>
    suppliers?: boolean | Jurnal$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | Jurnal$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Jurnal$fakturArgs<ExtArgs>
  }, ExtArgs["result"]["jurnal"]>

  export type JurnalSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_akun?: boolean
    id_pesanan_pembelian?: boolean
    id_hutang?: boolean
    id_faktur?: boolean
    nama_jurnal_umum?: boolean
    debet?: boolean
    kredit?: boolean
    created_at?: boolean
    akun?: boolean | Jurnal$akunArgs<ExtArgs>
    suppliers?: boolean | Jurnal$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | Jurnal$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Jurnal$fakturArgs<ExtArgs>
  }, ExtArgs["result"]["jurnal"]>

  export type JurnalSelectScalar = {
    id?: boolean
    id_akun?: boolean
    id_pesanan_pembelian?: boolean
    id_hutang?: boolean
    id_faktur?: boolean
    nama_jurnal_umum?: boolean
    debet?: boolean
    kredit?: boolean
    created_at?: boolean
  }

  export type JurnalOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "id_akun" | "id_pesanan_pembelian" | "id_hutang" | "id_faktur" | "nama_jurnal_umum" | "debet" | "kredit" | "created_at", ExtArgs["result"]["jurnal"]>
  export type JurnalInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    akun?: boolean | Jurnal$akunArgs<ExtArgs>
    suppliers?: boolean | Jurnal$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | Jurnal$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Jurnal$fakturArgs<ExtArgs>
  }
  export type JurnalIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    akun?: boolean | Jurnal$akunArgs<ExtArgs>
    suppliers?: boolean | Jurnal$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | Jurnal$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Jurnal$fakturArgs<ExtArgs>
  }
  export type JurnalIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    akun?: boolean | Jurnal$akunArgs<ExtArgs>
    suppliers?: boolean | Jurnal$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | Jurnal$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Jurnal$fakturArgs<ExtArgs>
  }

  export type $JurnalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Jurnal"
    objects: {
      akun: Prisma.$AkunPayload<ExtArgs> | null
      suppliers: Prisma.$SupplierPayload<ExtArgs> | null
      pesanan_pembelian: Prisma.$PesananPembelianPayload<ExtArgs> | null
      faktur: Prisma.$FakturPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      id_akun: string | null
      id_pesanan_pembelian: string | null
      id_hutang: string | null
      id_faktur: string | null
      nama_jurnal_umum: string
      debet: number
      kredit: number
      created_at: Date
    }, ExtArgs["result"]["jurnal"]>
    composites: {}
  }

  type JurnalGetPayload<S extends boolean | null | undefined | JurnalDefaultArgs> = $Result.GetResult<Prisma.$JurnalPayload, S>

  type JurnalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<JurnalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: JurnalCountAggregateInputType | true
    }

  export interface JurnalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Jurnal'], meta: { name: 'Jurnal' } }
    /**
     * Find zero or one Jurnal that matches the filter.
     * @param {JurnalFindUniqueArgs} args - Arguments to find a Jurnal
     * @example
     * // Get one Jurnal
     * const jurnal = await prisma.jurnal.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends JurnalFindUniqueArgs>(args: SelectSubset<T, JurnalFindUniqueArgs<ExtArgs>>): Prisma__JurnalClient<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Jurnal that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {JurnalFindUniqueOrThrowArgs} args - Arguments to find a Jurnal
     * @example
     * // Get one Jurnal
     * const jurnal = await prisma.jurnal.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends JurnalFindUniqueOrThrowArgs>(args: SelectSubset<T, JurnalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__JurnalClient<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Jurnal that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalFindFirstArgs} args - Arguments to find a Jurnal
     * @example
     * // Get one Jurnal
     * const jurnal = await prisma.jurnal.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends JurnalFindFirstArgs>(args?: SelectSubset<T, JurnalFindFirstArgs<ExtArgs>>): Prisma__JurnalClient<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Jurnal that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalFindFirstOrThrowArgs} args - Arguments to find a Jurnal
     * @example
     * // Get one Jurnal
     * const jurnal = await prisma.jurnal.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends JurnalFindFirstOrThrowArgs>(args?: SelectSubset<T, JurnalFindFirstOrThrowArgs<ExtArgs>>): Prisma__JurnalClient<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Jurnals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Jurnals
     * const jurnals = await prisma.jurnal.findMany()
     * 
     * // Get first 10 Jurnals
     * const jurnals = await prisma.jurnal.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const jurnalWithIdOnly = await prisma.jurnal.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends JurnalFindManyArgs>(args?: SelectSubset<T, JurnalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Jurnal.
     * @param {JurnalCreateArgs} args - Arguments to create a Jurnal.
     * @example
     * // Create one Jurnal
     * const Jurnal = await prisma.jurnal.create({
     *   data: {
     *     // ... data to create a Jurnal
     *   }
     * })
     * 
     */
    create<T extends JurnalCreateArgs>(args: SelectSubset<T, JurnalCreateArgs<ExtArgs>>): Prisma__JurnalClient<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Jurnals.
     * @param {JurnalCreateManyArgs} args - Arguments to create many Jurnals.
     * @example
     * // Create many Jurnals
     * const jurnal = await prisma.jurnal.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends JurnalCreateManyArgs>(args?: SelectSubset<T, JurnalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Jurnals and returns the data saved in the database.
     * @param {JurnalCreateManyAndReturnArgs} args - Arguments to create many Jurnals.
     * @example
     * // Create many Jurnals
     * const jurnal = await prisma.jurnal.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Jurnals and only return the `id`
     * const jurnalWithIdOnly = await prisma.jurnal.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends JurnalCreateManyAndReturnArgs>(args?: SelectSubset<T, JurnalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Jurnal.
     * @param {JurnalDeleteArgs} args - Arguments to delete one Jurnal.
     * @example
     * // Delete one Jurnal
     * const Jurnal = await prisma.jurnal.delete({
     *   where: {
     *     // ... filter to delete one Jurnal
     *   }
     * })
     * 
     */
    delete<T extends JurnalDeleteArgs>(args: SelectSubset<T, JurnalDeleteArgs<ExtArgs>>): Prisma__JurnalClient<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Jurnal.
     * @param {JurnalUpdateArgs} args - Arguments to update one Jurnal.
     * @example
     * // Update one Jurnal
     * const jurnal = await prisma.jurnal.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends JurnalUpdateArgs>(args: SelectSubset<T, JurnalUpdateArgs<ExtArgs>>): Prisma__JurnalClient<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Jurnals.
     * @param {JurnalDeleteManyArgs} args - Arguments to filter Jurnals to delete.
     * @example
     * // Delete a few Jurnals
     * const { count } = await prisma.jurnal.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends JurnalDeleteManyArgs>(args?: SelectSubset<T, JurnalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Jurnals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Jurnals
     * const jurnal = await prisma.jurnal.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends JurnalUpdateManyArgs>(args: SelectSubset<T, JurnalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Jurnals and returns the data updated in the database.
     * @param {JurnalUpdateManyAndReturnArgs} args - Arguments to update many Jurnals.
     * @example
     * // Update many Jurnals
     * const jurnal = await prisma.jurnal.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Jurnals and only return the `id`
     * const jurnalWithIdOnly = await prisma.jurnal.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends JurnalUpdateManyAndReturnArgs>(args: SelectSubset<T, JurnalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Jurnal.
     * @param {JurnalUpsertArgs} args - Arguments to update or create a Jurnal.
     * @example
     * // Update or create a Jurnal
     * const jurnal = await prisma.jurnal.upsert({
     *   create: {
     *     // ... data to create a Jurnal
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Jurnal we want to update
     *   }
     * })
     */
    upsert<T extends JurnalUpsertArgs>(args: SelectSubset<T, JurnalUpsertArgs<ExtArgs>>): Prisma__JurnalClient<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Jurnals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalCountArgs} args - Arguments to filter Jurnals to count.
     * @example
     * // Count the number of Jurnals
     * const count = await prisma.jurnal.count({
     *   where: {
     *     // ... the filter for the Jurnals we want to count
     *   }
     * })
    **/
    count<T extends JurnalCountArgs>(
      args?: Subset<T, JurnalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], JurnalCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Jurnal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends JurnalAggregateArgs>(args: Subset<T, JurnalAggregateArgs>): Prisma.PrismaPromise<GetJurnalAggregateType<T>>

    /**
     * Group by Jurnal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends JurnalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: JurnalGroupByArgs['orderBy'] }
        : { orderBy?: JurnalGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, JurnalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJurnalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Jurnal model
   */
  readonly fields: JurnalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Jurnal.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__JurnalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    akun<T extends Jurnal$akunArgs<ExtArgs> = {}>(args?: Subset<T, Jurnal$akunArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    suppliers<T extends Jurnal$suppliersArgs<ExtArgs> = {}>(args?: Subset<T, Jurnal$suppliersArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    pesanan_pembelian<T extends Jurnal$pesanan_pembelianArgs<ExtArgs> = {}>(args?: Subset<T, Jurnal$pesanan_pembelianArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    faktur<T extends Jurnal$fakturArgs<ExtArgs> = {}>(args?: Subset<T, Jurnal$fakturArgs<ExtArgs>>): Prisma__FakturClient<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Jurnal model
   */
  interface JurnalFieldRefs {
    readonly id: FieldRef<"Jurnal", 'String'>
    readonly id_akun: FieldRef<"Jurnal", 'String'>
    readonly id_pesanan_pembelian: FieldRef<"Jurnal", 'String'>
    readonly id_hutang: FieldRef<"Jurnal", 'String'>
    readonly id_faktur: FieldRef<"Jurnal", 'String'>
    readonly nama_jurnal_umum: FieldRef<"Jurnal", 'String'>
    readonly debet: FieldRef<"Jurnal", 'Float'>
    readonly kredit: FieldRef<"Jurnal", 'Float'>
    readonly created_at: FieldRef<"Jurnal", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Jurnal findUnique
   */
  export type JurnalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    /**
     * Filter, which Jurnal to fetch.
     */
    where: JurnalWhereUniqueInput
  }

  /**
   * Jurnal findUniqueOrThrow
   */
  export type JurnalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    /**
     * Filter, which Jurnal to fetch.
     */
    where: JurnalWhereUniqueInput
  }

  /**
   * Jurnal findFirst
   */
  export type JurnalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    /**
     * Filter, which Jurnal to fetch.
     */
    where?: JurnalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jurnals to fetch.
     */
    orderBy?: JurnalOrderByWithRelationInput | JurnalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Jurnals.
     */
    cursor?: JurnalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jurnals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jurnals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Jurnals.
     */
    distinct?: JurnalScalarFieldEnum | JurnalScalarFieldEnum[]
  }

  /**
   * Jurnal findFirstOrThrow
   */
  export type JurnalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    /**
     * Filter, which Jurnal to fetch.
     */
    where?: JurnalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jurnals to fetch.
     */
    orderBy?: JurnalOrderByWithRelationInput | JurnalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Jurnals.
     */
    cursor?: JurnalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jurnals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jurnals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Jurnals.
     */
    distinct?: JurnalScalarFieldEnum | JurnalScalarFieldEnum[]
  }

  /**
   * Jurnal findMany
   */
  export type JurnalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    /**
     * Filter, which Jurnals to fetch.
     */
    where?: JurnalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jurnals to fetch.
     */
    orderBy?: JurnalOrderByWithRelationInput | JurnalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Jurnals.
     */
    cursor?: JurnalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jurnals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jurnals.
     */
    skip?: number
    distinct?: JurnalScalarFieldEnum | JurnalScalarFieldEnum[]
  }

  /**
   * Jurnal create
   */
  export type JurnalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    /**
     * The data needed to create a Jurnal.
     */
    data: XOR<JurnalCreateInput, JurnalUncheckedCreateInput>
  }

  /**
   * Jurnal createMany
   */
  export type JurnalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Jurnals.
     */
    data: JurnalCreateManyInput | JurnalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Jurnal createManyAndReturn
   */
  export type JurnalCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * The data used to create many Jurnals.
     */
    data: JurnalCreateManyInput | JurnalCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Jurnal update
   */
  export type JurnalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    /**
     * The data needed to update a Jurnal.
     */
    data: XOR<JurnalUpdateInput, JurnalUncheckedUpdateInput>
    /**
     * Choose, which Jurnal to update.
     */
    where: JurnalWhereUniqueInput
  }

  /**
   * Jurnal updateMany
   */
  export type JurnalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Jurnals.
     */
    data: XOR<JurnalUpdateManyMutationInput, JurnalUncheckedUpdateManyInput>
    /**
     * Filter which Jurnals to update
     */
    where?: JurnalWhereInput
    /**
     * Limit how many Jurnals to update.
     */
    limit?: number
  }

  /**
   * Jurnal updateManyAndReturn
   */
  export type JurnalUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * The data used to update Jurnals.
     */
    data: XOR<JurnalUpdateManyMutationInput, JurnalUncheckedUpdateManyInput>
    /**
     * Filter which Jurnals to update
     */
    where?: JurnalWhereInput
    /**
     * Limit how many Jurnals to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Jurnal upsert
   */
  export type JurnalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    /**
     * The filter to search for the Jurnal to update in case it exists.
     */
    where: JurnalWhereUniqueInput
    /**
     * In case the Jurnal found by the `where` argument doesn't exist, create a new Jurnal with this data.
     */
    create: XOR<JurnalCreateInput, JurnalUncheckedCreateInput>
    /**
     * In case the Jurnal was found with the provided `where` argument, update it with this data.
     */
    update: XOR<JurnalUpdateInput, JurnalUncheckedUpdateInput>
  }

  /**
   * Jurnal delete
   */
  export type JurnalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    /**
     * Filter which Jurnal to delete.
     */
    where: JurnalWhereUniqueInput
  }

  /**
   * Jurnal deleteMany
   */
  export type JurnalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Jurnals to delete
     */
    where?: JurnalWhereInput
    /**
     * Limit how many Jurnals to delete.
     */
    limit?: number
  }

  /**
   * Jurnal.akun
   */
  export type Jurnal$akunArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    where?: AkunWhereInput
  }

  /**
   * Jurnal.suppliers
   */
  export type Jurnal$suppliersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    where?: SupplierWhereInput
  }

  /**
   * Jurnal.pesanan_pembelian
   */
  export type Jurnal$pesanan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    where?: PesananPembelianWhereInput
  }

  /**
   * Jurnal.faktur
   */
  export type Jurnal$fakturArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    where?: FakturWhereInput
  }

  /**
   * Jurnal without action
   */
  export type JurnalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
  }


  /**
   * Model BukuBesar
   */

  export type AggregateBukuBesar = {
    _count: BukuBesarCountAggregateOutputType | null
    _avg: BukuBesarAvgAggregateOutputType | null
    _sum: BukuBesarSumAggregateOutputType | null
    _min: BukuBesarMinAggregateOutputType | null
    _max: BukuBesarMaxAggregateOutputType | null
  }

  export type BukuBesarAvgAggregateOutputType = {
    debet: number | null
    kredit: number | null
    saldo: number | null
  }

  export type BukuBesarSumAggregateOutputType = {
    debet: number | null
    kredit: number | null
    saldo: number | null
  }

  export type BukuBesarMinAggregateOutputType = {
    id: string | null
    id_akun: string | null
    id_pesanan_pembelian: string | null
    id_hutang: string | null
    id_faktur: string | null
    nama_buku_besar: string | null
    debet: number | null
    kredit: number | null
    saldo: number | null
    created_at: Date | null
  }

  export type BukuBesarMaxAggregateOutputType = {
    id: string | null
    id_akun: string | null
    id_pesanan_pembelian: string | null
    id_hutang: string | null
    id_faktur: string | null
    nama_buku_besar: string | null
    debet: number | null
    kredit: number | null
    saldo: number | null
    created_at: Date | null
  }

  export type BukuBesarCountAggregateOutputType = {
    id: number
    id_akun: number
    id_pesanan_pembelian: number
    id_hutang: number
    id_faktur: number
    nama_buku_besar: number
    debet: number
    kredit: number
    saldo: number
    created_at: number
    _all: number
  }


  export type BukuBesarAvgAggregateInputType = {
    debet?: true
    kredit?: true
    saldo?: true
  }

  export type BukuBesarSumAggregateInputType = {
    debet?: true
    kredit?: true
    saldo?: true
  }

  export type BukuBesarMinAggregateInputType = {
    id?: true
    id_akun?: true
    id_pesanan_pembelian?: true
    id_hutang?: true
    id_faktur?: true
    nama_buku_besar?: true
    debet?: true
    kredit?: true
    saldo?: true
    created_at?: true
  }

  export type BukuBesarMaxAggregateInputType = {
    id?: true
    id_akun?: true
    id_pesanan_pembelian?: true
    id_hutang?: true
    id_faktur?: true
    nama_buku_besar?: true
    debet?: true
    kredit?: true
    saldo?: true
    created_at?: true
  }

  export type BukuBesarCountAggregateInputType = {
    id?: true
    id_akun?: true
    id_pesanan_pembelian?: true
    id_hutang?: true
    id_faktur?: true
    nama_buku_besar?: true
    debet?: true
    kredit?: true
    saldo?: true
    created_at?: true
    _all?: true
  }

  export type BukuBesarAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BukuBesar to aggregate.
     */
    where?: BukuBesarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BukuBesars to fetch.
     */
    orderBy?: BukuBesarOrderByWithRelationInput | BukuBesarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BukuBesarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BukuBesars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BukuBesars.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BukuBesars
    **/
    _count?: true | BukuBesarCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BukuBesarAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BukuBesarSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BukuBesarMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BukuBesarMaxAggregateInputType
  }

  export type GetBukuBesarAggregateType<T extends BukuBesarAggregateArgs> = {
        [P in keyof T & keyof AggregateBukuBesar]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBukuBesar[P]>
      : GetScalarType<T[P], AggregateBukuBesar[P]>
  }




  export type BukuBesarGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BukuBesarWhereInput
    orderBy?: BukuBesarOrderByWithAggregationInput | BukuBesarOrderByWithAggregationInput[]
    by: BukuBesarScalarFieldEnum[] | BukuBesarScalarFieldEnum
    having?: BukuBesarScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BukuBesarCountAggregateInputType | true
    _avg?: BukuBesarAvgAggregateInputType
    _sum?: BukuBesarSumAggregateInputType
    _min?: BukuBesarMinAggregateInputType
    _max?: BukuBesarMaxAggregateInputType
  }

  export type BukuBesarGroupByOutputType = {
    id: string
    id_akun: string | null
    id_pesanan_pembelian: string | null
    id_hutang: string | null
    id_faktur: string | null
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at: Date
    _count: BukuBesarCountAggregateOutputType | null
    _avg: BukuBesarAvgAggregateOutputType | null
    _sum: BukuBesarSumAggregateOutputType | null
    _min: BukuBesarMinAggregateOutputType | null
    _max: BukuBesarMaxAggregateOutputType | null
  }

  type GetBukuBesarGroupByPayload<T extends BukuBesarGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BukuBesarGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BukuBesarGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BukuBesarGroupByOutputType[P]>
            : GetScalarType<T[P], BukuBesarGroupByOutputType[P]>
        }
      >
    >


  export type BukuBesarSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_akun?: boolean
    id_pesanan_pembelian?: boolean
    id_hutang?: boolean
    id_faktur?: boolean
    nama_buku_besar?: boolean
    debet?: boolean
    kredit?: boolean
    saldo?: boolean
    created_at?: boolean
    akun?: boolean | BukuBesar$akunArgs<ExtArgs>
    suppliers?: boolean | BukuBesar$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | BukuBesar$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | BukuBesar$fakturArgs<ExtArgs>
  }, ExtArgs["result"]["bukuBesar"]>

  export type BukuBesarSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_akun?: boolean
    id_pesanan_pembelian?: boolean
    id_hutang?: boolean
    id_faktur?: boolean
    nama_buku_besar?: boolean
    debet?: boolean
    kredit?: boolean
    saldo?: boolean
    created_at?: boolean
    akun?: boolean | BukuBesar$akunArgs<ExtArgs>
    suppliers?: boolean | BukuBesar$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | BukuBesar$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | BukuBesar$fakturArgs<ExtArgs>
  }, ExtArgs["result"]["bukuBesar"]>

  export type BukuBesarSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_akun?: boolean
    id_pesanan_pembelian?: boolean
    id_hutang?: boolean
    id_faktur?: boolean
    nama_buku_besar?: boolean
    debet?: boolean
    kredit?: boolean
    saldo?: boolean
    created_at?: boolean
    akun?: boolean | BukuBesar$akunArgs<ExtArgs>
    suppliers?: boolean | BukuBesar$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | BukuBesar$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | BukuBesar$fakturArgs<ExtArgs>
  }, ExtArgs["result"]["bukuBesar"]>

  export type BukuBesarSelectScalar = {
    id?: boolean
    id_akun?: boolean
    id_pesanan_pembelian?: boolean
    id_hutang?: boolean
    id_faktur?: boolean
    nama_buku_besar?: boolean
    debet?: boolean
    kredit?: boolean
    saldo?: boolean
    created_at?: boolean
  }

  export type BukuBesarOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "id_akun" | "id_pesanan_pembelian" | "id_hutang" | "id_faktur" | "nama_buku_besar" | "debet" | "kredit" | "saldo" | "created_at", ExtArgs["result"]["bukuBesar"]>
  export type BukuBesarInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    akun?: boolean | BukuBesar$akunArgs<ExtArgs>
    suppliers?: boolean | BukuBesar$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | BukuBesar$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | BukuBesar$fakturArgs<ExtArgs>
  }
  export type BukuBesarIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    akun?: boolean | BukuBesar$akunArgs<ExtArgs>
    suppliers?: boolean | BukuBesar$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | BukuBesar$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | BukuBesar$fakturArgs<ExtArgs>
  }
  export type BukuBesarIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    akun?: boolean | BukuBesar$akunArgs<ExtArgs>
    suppliers?: boolean | BukuBesar$suppliersArgs<ExtArgs>
    pesanan_pembelian?: boolean | BukuBesar$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | BukuBesar$fakturArgs<ExtArgs>
  }

  export type $BukuBesarPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BukuBesar"
    objects: {
      akun: Prisma.$AkunPayload<ExtArgs> | null
      suppliers: Prisma.$SupplierPayload<ExtArgs> | null
      pesanan_pembelian: Prisma.$PesananPembelianPayload<ExtArgs> | null
      faktur: Prisma.$FakturPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      id_akun: string | null
      id_pesanan_pembelian: string | null
      id_hutang: string | null
      id_faktur: string | null
      nama_buku_besar: string
      debet: number
      kredit: number
      saldo: number
      created_at: Date
    }, ExtArgs["result"]["bukuBesar"]>
    composites: {}
  }

  type BukuBesarGetPayload<S extends boolean | null | undefined | BukuBesarDefaultArgs> = $Result.GetResult<Prisma.$BukuBesarPayload, S>

  type BukuBesarCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BukuBesarFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BukuBesarCountAggregateInputType | true
    }

  export interface BukuBesarDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BukuBesar'], meta: { name: 'BukuBesar' } }
    /**
     * Find zero or one BukuBesar that matches the filter.
     * @param {BukuBesarFindUniqueArgs} args - Arguments to find a BukuBesar
     * @example
     * // Get one BukuBesar
     * const bukuBesar = await prisma.bukuBesar.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BukuBesarFindUniqueArgs>(args: SelectSubset<T, BukuBesarFindUniqueArgs<ExtArgs>>): Prisma__BukuBesarClient<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BukuBesar that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BukuBesarFindUniqueOrThrowArgs} args - Arguments to find a BukuBesar
     * @example
     * // Get one BukuBesar
     * const bukuBesar = await prisma.bukuBesar.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BukuBesarFindUniqueOrThrowArgs>(args: SelectSubset<T, BukuBesarFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BukuBesarClient<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BukuBesar that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BukuBesarFindFirstArgs} args - Arguments to find a BukuBesar
     * @example
     * // Get one BukuBesar
     * const bukuBesar = await prisma.bukuBesar.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BukuBesarFindFirstArgs>(args?: SelectSubset<T, BukuBesarFindFirstArgs<ExtArgs>>): Prisma__BukuBesarClient<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BukuBesar that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BukuBesarFindFirstOrThrowArgs} args - Arguments to find a BukuBesar
     * @example
     * // Get one BukuBesar
     * const bukuBesar = await prisma.bukuBesar.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BukuBesarFindFirstOrThrowArgs>(args?: SelectSubset<T, BukuBesarFindFirstOrThrowArgs<ExtArgs>>): Prisma__BukuBesarClient<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BukuBesars that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BukuBesarFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BukuBesars
     * const bukuBesars = await prisma.bukuBesar.findMany()
     * 
     * // Get first 10 BukuBesars
     * const bukuBesars = await prisma.bukuBesar.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bukuBesarWithIdOnly = await prisma.bukuBesar.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BukuBesarFindManyArgs>(args?: SelectSubset<T, BukuBesarFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BukuBesar.
     * @param {BukuBesarCreateArgs} args - Arguments to create a BukuBesar.
     * @example
     * // Create one BukuBesar
     * const BukuBesar = await prisma.bukuBesar.create({
     *   data: {
     *     // ... data to create a BukuBesar
     *   }
     * })
     * 
     */
    create<T extends BukuBesarCreateArgs>(args: SelectSubset<T, BukuBesarCreateArgs<ExtArgs>>): Prisma__BukuBesarClient<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BukuBesars.
     * @param {BukuBesarCreateManyArgs} args - Arguments to create many BukuBesars.
     * @example
     * // Create many BukuBesars
     * const bukuBesar = await prisma.bukuBesar.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BukuBesarCreateManyArgs>(args?: SelectSubset<T, BukuBesarCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BukuBesars and returns the data saved in the database.
     * @param {BukuBesarCreateManyAndReturnArgs} args - Arguments to create many BukuBesars.
     * @example
     * // Create many BukuBesars
     * const bukuBesar = await prisma.bukuBesar.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BukuBesars and only return the `id`
     * const bukuBesarWithIdOnly = await prisma.bukuBesar.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BukuBesarCreateManyAndReturnArgs>(args?: SelectSubset<T, BukuBesarCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BukuBesar.
     * @param {BukuBesarDeleteArgs} args - Arguments to delete one BukuBesar.
     * @example
     * // Delete one BukuBesar
     * const BukuBesar = await prisma.bukuBesar.delete({
     *   where: {
     *     // ... filter to delete one BukuBesar
     *   }
     * })
     * 
     */
    delete<T extends BukuBesarDeleteArgs>(args: SelectSubset<T, BukuBesarDeleteArgs<ExtArgs>>): Prisma__BukuBesarClient<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BukuBesar.
     * @param {BukuBesarUpdateArgs} args - Arguments to update one BukuBesar.
     * @example
     * // Update one BukuBesar
     * const bukuBesar = await prisma.bukuBesar.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BukuBesarUpdateArgs>(args: SelectSubset<T, BukuBesarUpdateArgs<ExtArgs>>): Prisma__BukuBesarClient<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BukuBesars.
     * @param {BukuBesarDeleteManyArgs} args - Arguments to filter BukuBesars to delete.
     * @example
     * // Delete a few BukuBesars
     * const { count } = await prisma.bukuBesar.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BukuBesarDeleteManyArgs>(args?: SelectSubset<T, BukuBesarDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BukuBesars.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BukuBesarUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BukuBesars
     * const bukuBesar = await prisma.bukuBesar.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BukuBesarUpdateManyArgs>(args: SelectSubset<T, BukuBesarUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BukuBesars and returns the data updated in the database.
     * @param {BukuBesarUpdateManyAndReturnArgs} args - Arguments to update many BukuBesars.
     * @example
     * // Update many BukuBesars
     * const bukuBesar = await prisma.bukuBesar.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BukuBesars and only return the `id`
     * const bukuBesarWithIdOnly = await prisma.bukuBesar.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BukuBesarUpdateManyAndReturnArgs>(args: SelectSubset<T, BukuBesarUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BukuBesar.
     * @param {BukuBesarUpsertArgs} args - Arguments to update or create a BukuBesar.
     * @example
     * // Update or create a BukuBesar
     * const bukuBesar = await prisma.bukuBesar.upsert({
     *   create: {
     *     // ... data to create a BukuBesar
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BukuBesar we want to update
     *   }
     * })
     */
    upsert<T extends BukuBesarUpsertArgs>(args: SelectSubset<T, BukuBesarUpsertArgs<ExtArgs>>): Prisma__BukuBesarClient<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BukuBesars.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BukuBesarCountArgs} args - Arguments to filter BukuBesars to count.
     * @example
     * // Count the number of BukuBesars
     * const count = await prisma.bukuBesar.count({
     *   where: {
     *     // ... the filter for the BukuBesars we want to count
     *   }
     * })
    **/
    count<T extends BukuBesarCountArgs>(
      args?: Subset<T, BukuBesarCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BukuBesarCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BukuBesar.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BukuBesarAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BukuBesarAggregateArgs>(args: Subset<T, BukuBesarAggregateArgs>): Prisma.PrismaPromise<GetBukuBesarAggregateType<T>>

    /**
     * Group by BukuBesar.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BukuBesarGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BukuBesarGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BukuBesarGroupByArgs['orderBy'] }
        : { orderBy?: BukuBesarGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BukuBesarGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBukuBesarGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BukuBesar model
   */
  readonly fields: BukuBesarFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BukuBesar.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BukuBesarClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    akun<T extends BukuBesar$akunArgs<ExtArgs> = {}>(args?: Subset<T, BukuBesar$akunArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    suppliers<T extends BukuBesar$suppliersArgs<ExtArgs> = {}>(args?: Subset<T, BukuBesar$suppliersArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    pesanan_pembelian<T extends BukuBesar$pesanan_pembelianArgs<ExtArgs> = {}>(args?: Subset<T, BukuBesar$pesanan_pembelianArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    faktur<T extends BukuBesar$fakturArgs<ExtArgs> = {}>(args?: Subset<T, BukuBesar$fakturArgs<ExtArgs>>): Prisma__FakturClient<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BukuBesar model
   */
  interface BukuBesarFieldRefs {
    readonly id: FieldRef<"BukuBesar", 'String'>
    readonly id_akun: FieldRef<"BukuBesar", 'String'>
    readonly id_pesanan_pembelian: FieldRef<"BukuBesar", 'String'>
    readonly id_hutang: FieldRef<"BukuBesar", 'String'>
    readonly id_faktur: FieldRef<"BukuBesar", 'String'>
    readonly nama_buku_besar: FieldRef<"BukuBesar", 'String'>
    readonly debet: FieldRef<"BukuBesar", 'Float'>
    readonly kredit: FieldRef<"BukuBesar", 'Float'>
    readonly saldo: FieldRef<"BukuBesar", 'Float'>
    readonly created_at: FieldRef<"BukuBesar", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BukuBesar findUnique
   */
  export type BukuBesarFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    /**
     * Filter, which BukuBesar to fetch.
     */
    where: BukuBesarWhereUniqueInput
  }

  /**
   * BukuBesar findUniqueOrThrow
   */
  export type BukuBesarFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    /**
     * Filter, which BukuBesar to fetch.
     */
    where: BukuBesarWhereUniqueInput
  }

  /**
   * BukuBesar findFirst
   */
  export type BukuBesarFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    /**
     * Filter, which BukuBesar to fetch.
     */
    where?: BukuBesarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BukuBesars to fetch.
     */
    orderBy?: BukuBesarOrderByWithRelationInput | BukuBesarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BukuBesars.
     */
    cursor?: BukuBesarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BukuBesars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BukuBesars.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BukuBesars.
     */
    distinct?: BukuBesarScalarFieldEnum | BukuBesarScalarFieldEnum[]
  }

  /**
   * BukuBesar findFirstOrThrow
   */
  export type BukuBesarFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    /**
     * Filter, which BukuBesar to fetch.
     */
    where?: BukuBesarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BukuBesars to fetch.
     */
    orderBy?: BukuBesarOrderByWithRelationInput | BukuBesarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BukuBesars.
     */
    cursor?: BukuBesarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BukuBesars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BukuBesars.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BukuBesars.
     */
    distinct?: BukuBesarScalarFieldEnum | BukuBesarScalarFieldEnum[]
  }

  /**
   * BukuBesar findMany
   */
  export type BukuBesarFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    /**
     * Filter, which BukuBesars to fetch.
     */
    where?: BukuBesarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BukuBesars to fetch.
     */
    orderBy?: BukuBesarOrderByWithRelationInput | BukuBesarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BukuBesars.
     */
    cursor?: BukuBesarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BukuBesars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BukuBesars.
     */
    skip?: number
    distinct?: BukuBesarScalarFieldEnum | BukuBesarScalarFieldEnum[]
  }

  /**
   * BukuBesar create
   */
  export type BukuBesarCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    /**
     * The data needed to create a BukuBesar.
     */
    data: XOR<BukuBesarCreateInput, BukuBesarUncheckedCreateInput>
  }

  /**
   * BukuBesar createMany
   */
  export type BukuBesarCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BukuBesars.
     */
    data: BukuBesarCreateManyInput | BukuBesarCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BukuBesar createManyAndReturn
   */
  export type BukuBesarCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * The data used to create many BukuBesars.
     */
    data: BukuBesarCreateManyInput | BukuBesarCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BukuBesar update
   */
  export type BukuBesarUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    /**
     * The data needed to update a BukuBesar.
     */
    data: XOR<BukuBesarUpdateInput, BukuBesarUncheckedUpdateInput>
    /**
     * Choose, which BukuBesar to update.
     */
    where: BukuBesarWhereUniqueInput
  }

  /**
   * BukuBesar updateMany
   */
  export type BukuBesarUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BukuBesars.
     */
    data: XOR<BukuBesarUpdateManyMutationInput, BukuBesarUncheckedUpdateManyInput>
    /**
     * Filter which BukuBesars to update
     */
    where?: BukuBesarWhereInput
    /**
     * Limit how many BukuBesars to update.
     */
    limit?: number
  }

  /**
   * BukuBesar updateManyAndReturn
   */
  export type BukuBesarUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * The data used to update BukuBesars.
     */
    data: XOR<BukuBesarUpdateManyMutationInput, BukuBesarUncheckedUpdateManyInput>
    /**
     * Filter which BukuBesars to update
     */
    where?: BukuBesarWhereInput
    /**
     * Limit how many BukuBesars to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BukuBesar upsert
   */
  export type BukuBesarUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    /**
     * The filter to search for the BukuBesar to update in case it exists.
     */
    where: BukuBesarWhereUniqueInput
    /**
     * In case the BukuBesar found by the `where` argument doesn't exist, create a new BukuBesar with this data.
     */
    create: XOR<BukuBesarCreateInput, BukuBesarUncheckedCreateInput>
    /**
     * In case the BukuBesar was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BukuBesarUpdateInput, BukuBesarUncheckedUpdateInput>
  }

  /**
   * BukuBesar delete
   */
  export type BukuBesarDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    /**
     * Filter which BukuBesar to delete.
     */
    where: BukuBesarWhereUniqueInput
  }

  /**
   * BukuBesar deleteMany
   */
  export type BukuBesarDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BukuBesars to delete
     */
    where?: BukuBesarWhereInput
    /**
     * Limit how many BukuBesars to delete.
     */
    limit?: number
  }

  /**
   * BukuBesar.akun
   */
  export type BukuBesar$akunArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    where?: AkunWhereInput
  }

  /**
   * BukuBesar.suppliers
   */
  export type BukuBesar$suppliersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    where?: SupplierWhereInput
  }

  /**
   * BukuBesar.pesanan_pembelian
   */
  export type BukuBesar$pesanan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    where?: PesananPembelianWhereInput
  }

  /**
   * BukuBesar.faktur
   */
  export type BukuBesar$fakturArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    where?: FakturWhereInput
  }

  /**
   * BukuBesar without action
   */
  export type BukuBesarDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
  }


  /**
   * Model Supplier
   */

  export type AggregateSupplier = {
    _count: SupplierCountAggregateOutputType | null
    _avg: SupplierAvgAggregateOutputType | null
    _sum: SupplierSumAggregateOutputType | null
    _min: SupplierMinAggregateOutputType | null
    _max: SupplierMaxAggregateOutputType | null
  }

  export type SupplierAvgAggregateOutputType = {
    telp: number | null
    saldo_hutang: number | null
  }

  export type SupplierSumAggregateOutputType = {
    telp: number | null
    saldo_hutang: number | null
  }

  export type SupplierMinAggregateOutputType = {
    id: string | null
    nama: string | null
    telp: number | null
    saldo_hutang: number | null
    created_at: Date | null
    deleted_at: Date | null
  }

  export type SupplierMaxAggregateOutputType = {
    id: string | null
    nama: string | null
    telp: number | null
    saldo_hutang: number | null
    created_at: Date | null
    deleted_at: Date | null
  }

  export type SupplierCountAggregateOutputType = {
    id: number
    nama: number
    telp: number
    saldo_hutang: number
    created_at: number
    deleted_at: number
    _all: number
  }


  export type SupplierAvgAggregateInputType = {
    telp?: true
    saldo_hutang?: true
  }

  export type SupplierSumAggregateInputType = {
    telp?: true
    saldo_hutang?: true
  }

  export type SupplierMinAggregateInputType = {
    id?: true
    nama?: true
    telp?: true
    saldo_hutang?: true
    created_at?: true
    deleted_at?: true
  }

  export type SupplierMaxAggregateInputType = {
    id?: true
    nama?: true
    telp?: true
    saldo_hutang?: true
    created_at?: true
    deleted_at?: true
  }

  export type SupplierCountAggregateInputType = {
    id?: true
    nama?: true
    telp?: true
    saldo_hutang?: true
    created_at?: true
    deleted_at?: true
    _all?: true
  }

  export type SupplierAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Supplier to aggregate.
     */
    where?: SupplierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Suppliers to fetch.
     */
    orderBy?: SupplierOrderByWithRelationInput | SupplierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SupplierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Suppliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Suppliers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Suppliers
    **/
    _count?: true | SupplierCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SupplierAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SupplierSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SupplierMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SupplierMaxAggregateInputType
  }

  export type GetSupplierAggregateType<T extends SupplierAggregateArgs> = {
        [P in keyof T & keyof AggregateSupplier]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSupplier[P]>
      : GetScalarType<T[P], AggregateSupplier[P]>
  }




  export type SupplierGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SupplierWhereInput
    orderBy?: SupplierOrderByWithAggregationInput | SupplierOrderByWithAggregationInput[]
    by: SupplierScalarFieldEnum[] | SupplierScalarFieldEnum
    having?: SupplierScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SupplierCountAggregateInputType | true
    _avg?: SupplierAvgAggregateInputType
    _sum?: SupplierSumAggregateInputType
    _min?: SupplierMinAggregateInputType
    _max?: SupplierMaxAggregateInputType
  }

  export type SupplierGroupByOutputType = {
    id: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at: Date
    deleted_at: Date | null
    _count: SupplierCountAggregateOutputType | null
    _avg: SupplierAvgAggregateOutputType | null
    _sum: SupplierSumAggregateOutputType | null
    _min: SupplierMinAggregateOutputType | null
    _max: SupplierMaxAggregateOutputType | null
  }

  type GetSupplierGroupByPayload<T extends SupplierGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SupplierGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SupplierGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SupplierGroupByOutputType[P]>
            : GetScalarType<T[P], SupplierGroupByOutputType[P]>
        }
      >
    >


  export type SupplierSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    telp?: boolean
    saldo_hutang?: boolean
    created_at?: boolean
    deleted_at?: boolean
    buku_besars?: boolean | Supplier$buku_besarsArgs<ExtArgs>
    jurnals?: boolean | Supplier$jurnalsArgs<ExtArgs>
    pesanan_pembelian?: boolean | Supplier$pesanan_pembelianArgs<ExtArgs>
    permintaanPembelian?: boolean | Supplier$permintaanPembelianArgs<ExtArgs>
    faktur?: boolean | Supplier$fakturArgs<ExtArgs>
    pembayaran?: boolean | Supplier$pembayaranArgs<ExtArgs>
    _count?: boolean | SupplierCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["supplier"]>

  export type SupplierSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    telp?: boolean
    saldo_hutang?: boolean
    created_at?: boolean
    deleted_at?: boolean
  }, ExtArgs["result"]["supplier"]>

  export type SupplierSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    telp?: boolean
    saldo_hutang?: boolean
    created_at?: boolean
    deleted_at?: boolean
  }, ExtArgs["result"]["supplier"]>

  export type SupplierSelectScalar = {
    id?: boolean
    nama?: boolean
    telp?: boolean
    saldo_hutang?: boolean
    created_at?: boolean
    deleted_at?: boolean
  }

  export type SupplierOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nama" | "telp" | "saldo_hutang" | "created_at" | "deleted_at", ExtArgs["result"]["supplier"]>
  export type SupplierInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buku_besars?: boolean | Supplier$buku_besarsArgs<ExtArgs>
    jurnals?: boolean | Supplier$jurnalsArgs<ExtArgs>
    pesanan_pembelian?: boolean | Supplier$pesanan_pembelianArgs<ExtArgs>
    permintaanPembelian?: boolean | Supplier$permintaanPembelianArgs<ExtArgs>
    faktur?: boolean | Supplier$fakturArgs<ExtArgs>
    pembayaran?: boolean | Supplier$pembayaranArgs<ExtArgs>
    _count?: boolean | SupplierCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SupplierIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type SupplierIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $SupplierPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Supplier"
    objects: {
      buku_besars: Prisma.$BukuBesarPayload<ExtArgs>[]
      jurnals: Prisma.$JurnalPayload<ExtArgs>[]
      pesanan_pembelian: Prisma.$PesananPembelianPayload<ExtArgs>[]
      permintaanPembelian: Prisma.$PermintaanPembelianPayload<ExtArgs>[]
      faktur: Prisma.$FakturPayload<ExtArgs>[]
      pembayaran: Prisma.$PembayaranPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nama: string
      telp: number
      saldo_hutang: number
      created_at: Date
      deleted_at: Date | null
    }, ExtArgs["result"]["supplier"]>
    composites: {}
  }

  type SupplierGetPayload<S extends boolean | null | undefined | SupplierDefaultArgs> = $Result.GetResult<Prisma.$SupplierPayload, S>

  type SupplierCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SupplierFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SupplierCountAggregateInputType | true
    }

  export interface SupplierDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Supplier'], meta: { name: 'Supplier' } }
    /**
     * Find zero or one Supplier that matches the filter.
     * @param {SupplierFindUniqueArgs} args - Arguments to find a Supplier
     * @example
     * // Get one Supplier
     * const supplier = await prisma.supplier.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SupplierFindUniqueArgs>(args: SelectSubset<T, SupplierFindUniqueArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Supplier that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SupplierFindUniqueOrThrowArgs} args - Arguments to find a Supplier
     * @example
     * // Get one Supplier
     * const supplier = await prisma.supplier.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SupplierFindUniqueOrThrowArgs>(args: SelectSubset<T, SupplierFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Supplier that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierFindFirstArgs} args - Arguments to find a Supplier
     * @example
     * // Get one Supplier
     * const supplier = await prisma.supplier.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SupplierFindFirstArgs>(args?: SelectSubset<T, SupplierFindFirstArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Supplier that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierFindFirstOrThrowArgs} args - Arguments to find a Supplier
     * @example
     * // Get one Supplier
     * const supplier = await prisma.supplier.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SupplierFindFirstOrThrowArgs>(args?: SelectSubset<T, SupplierFindFirstOrThrowArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Suppliers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Suppliers
     * const suppliers = await prisma.supplier.findMany()
     * 
     * // Get first 10 Suppliers
     * const suppliers = await prisma.supplier.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const supplierWithIdOnly = await prisma.supplier.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SupplierFindManyArgs>(args?: SelectSubset<T, SupplierFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Supplier.
     * @param {SupplierCreateArgs} args - Arguments to create a Supplier.
     * @example
     * // Create one Supplier
     * const Supplier = await prisma.supplier.create({
     *   data: {
     *     // ... data to create a Supplier
     *   }
     * })
     * 
     */
    create<T extends SupplierCreateArgs>(args: SelectSubset<T, SupplierCreateArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Suppliers.
     * @param {SupplierCreateManyArgs} args - Arguments to create many Suppliers.
     * @example
     * // Create many Suppliers
     * const supplier = await prisma.supplier.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SupplierCreateManyArgs>(args?: SelectSubset<T, SupplierCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Suppliers and returns the data saved in the database.
     * @param {SupplierCreateManyAndReturnArgs} args - Arguments to create many Suppliers.
     * @example
     * // Create many Suppliers
     * const supplier = await prisma.supplier.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Suppliers and only return the `id`
     * const supplierWithIdOnly = await prisma.supplier.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SupplierCreateManyAndReturnArgs>(args?: SelectSubset<T, SupplierCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Supplier.
     * @param {SupplierDeleteArgs} args - Arguments to delete one Supplier.
     * @example
     * // Delete one Supplier
     * const Supplier = await prisma.supplier.delete({
     *   where: {
     *     // ... filter to delete one Supplier
     *   }
     * })
     * 
     */
    delete<T extends SupplierDeleteArgs>(args: SelectSubset<T, SupplierDeleteArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Supplier.
     * @param {SupplierUpdateArgs} args - Arguments to update one Supplier.
     * @example
     * // Update one Supplier
     * const supplier = await prisma.supplier.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SupplierUpdateArgs>(args: SelectSubset<T, SupplierUpdateArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Suppliers.
     * @param {SupplierDeleteManyArgs} args - Arguments to filter Suppliers to delete.
     * @example
     * // Delete a few Suppliers
     * const { count } = await prisma.supplier.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SupplierDeleteManyArgs>(args?: SelectSubset<T, SupplierDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Suppliers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Suppliers
     * const supplier = await prisma.supplier.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SupplierUpdateManyArgs>(args: SelectSubset<T, SupplierUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Suppliers and returns the data updated in the database.
     * @param {SupplierUpdateManyAndReturnArgs} args - Arguments to update many Suppliers.
     * @example
     * // Update many Suppliers
     * const supplier = await prisma.supplier.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Suppliers and only return the `id`
     * const supplierWithIdOnly = await prisma.supplier.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SupplierUpdateManyAndReturnArgs>(args: SelectSubset<T, SupplierUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Supplier.
     * @param {SupplierUpsertArgs} args - Arguments to update or create a Supplier.
     * @example
     * // Update or create a Supplier
     * const supplier = await prisma.supplier.upsert({
     *   create: {
     *     // ... data to create a Supplier
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Supplier we want to update
     *   }
     * })
     */
    upsert<T extends SupplierUpsertArgs>(args: SelectSubset<T, SupplierUpsertArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Suppliers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierCountArgs} args - Arguments to filter Suppliers to count.
     * @example
     * // Count the number of Suppliers
     * const count = await prisma.supplier.count({
     *   where: {
     *     // ... the filter for the Suppliers we want to count
     *   }
     * })
    **/
    count<T extends SupplierCountArgs>(
      args?: Subset<T, SupplierCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SupplierCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Supplier.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SupplierAggregateArgs>(args: Subset<T, SupplierAggregateArgs>): Prisma.PrismaPromise<GetSupplierAggregateType<T>>

    /**
     * Group by Supplier.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SupplierGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SupplierGroupByArgs['orderBy'] }
        : { orderBy?: SupplierGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SupplierGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSupplierGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Supplier model
   */
  readonly fields: SupplierFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Supplier.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SupplierClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    buku_besars<T extends Supplier$buku_besarsArgs<ExtArgs> = {}>(args?: Subset<T, Supplier$buku_besarsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    jurnals<T extends Supplier$jurnalsArgs<ExtArgs> = {}>(args?: Subset<T, Supplier$jurnalsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    pesanan_pembelian<T extends Supplier$pesanan_pembelianArgs<ExtArgs> = {}>(args?: Subset<T, Supplier$pesanan_pembelianArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    permintaanPembelian<T extends Supplier$permintaanPembelianArgs<ExtArgs> = {}>(args?: Subset<T, Supplier$permintaanPembelianArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    faktur<T extends Supplier$fakturArgs<ExtArgs> = {}>(args?: Subset<T, Supplier$fakturArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    pembayaran<T extends Supplier$pembayaranArgs<ExtArgs> = {}>(args?: Subset<T, Supplier$pembayaranArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Supplier model
   */
  interface SupplierFieldRefs {
    readonly id: FieldRef<"Supplier", 'String'>
    readonly nama: FieldRef<"Supplier", 'String'>
    readonly telp: FieldRef<"Supplier", 'Int'>
    readonly saldo_hutang: FieldRef<"Supplier", 'Float'>
    readonly created_at: FieldRef<"Supplier", 'DateTime'>
    readonly deleted_at: FieldRef<"Supplier", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Supplier findUnique
   */
  export type SupplierFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter, which Supplier to fetch.
     */
    where: SupplierWhereUniqueInput
  }

  /**
   * Supplier findUniqueOrThrow
   */
  export type SupplierFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter, which Supplier to fetch.
     */
    where: SupplierWhereUniqueInput
  }

  /**
   * Supplier findFirst
   */
  export type SupplierFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter, which Supplier to fetch.
     */
    where?: SupplierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Suppliers to fetch.
     */
    orderBy?: SupplierOrderByWithRelationInput | SupplierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Suppliers.
     */
    cursor?: SupplierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Suppliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Suppliers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Suppliers.
     */
    distinct?: SupplierScalarFieldEnum | SupplierScalarFieldEnum[]
  }

  /**
   * Supplier findFirstOrThrow
   */
  export type SupplierFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter, which Supplier to fetch.
     */
    where?: SupplierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Suppliers to fetch.
     */
    orderBy?: SupplierOrderByWithRelationInput | SupplierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Suppliers.
     */
    cursor?: SupplierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Suppliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Suppliers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Suppliers.
     */
    distinct?: SupplierScalarFieldEnum | SupplierScalarFieldEnum[]
  }

  /**
   * Supplier findMany
   */
  export type SupplierFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter, which Suppliers to fetch.
     */
    where?: SupplierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Suppliers to fetch.
     */
    orderBy?: SupplierOrderByWithRelationInput | SupplierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Suppliers.
     */
    cursor?: SupplierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Suppliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Suppliers.
     */
    skip?: number
    distinct?: SupplierScalarFieldEnum | SupplierScalarFieldEnum[]
  }

  /**
   * Supplier create
   */
  export type SupplierCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * The data needed to create a Supplier.
     */
    data: XOR<SupplierCreateInput, SupplierUncheckedCreateInput>
  }

  /**
   * Supplier createMany
   */
  export type SupplierCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Suppliers.
     */
    data: SupplierCreateManyInput | SupplierCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Supplier createManyAndReturn
   */
  export type SupplierCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * The data used to create many Suppliers.
     */
    data: SupplierCreateManyInput | SupplierCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Supplier update
   */
  export type SupplierUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * The data needed to update a Supplier.
     */
    data: XOR<SupplierUpdateInput, SupplierUncheckedUpdateInput>
    /**
     * Choose, which Supplier to update.
     */
    where: SupplierWhereUniqueInput
  }

  /**
   * Supplier updateMany
   */
  export type SupplierUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Suppliers.
     */
    data: XOR<SupplierUpdateManyMutationInput, SupplierUncheckedUpdateManyInput>
    /**
     * Filter which Suppliers to update
     */
    where?: SupplierWhereInput
    /**
     * Limit how many Suppliers to update.
     */
    limit?: number
  }

  /**
   * Supplier updateManyAndReturn
   */
  export type SupplierUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * The data used to update Suppliers.
     */
    data: XOR<SupplierUpdateManyMutationInput, SupplierUncheckedUpdateManyInput>
    /**
     * Filter which Suppliers to update
     */
    where?: SupplierWhereInput
    /**
     * Limit how many Suppliers to update.
     */
    limit?: number
  }

  /**
   * Supplier upsert
   */
  export type SupplierUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * The filter to search for the Supplier to update in case it exists.
     */
    where: SupplierWhereUniqueInput
    /**
     * In case the Supplier found by the `where` argument doesn't exist, create a new Supplier with this data.
     */
    create: XOR<SupplierCreateInput, SupplierUncheckedCreateInput>
    /**
     * In case the Supplier was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SupplierUpdateInput, SupplierUncheckedUpdateInput>
  }

  /**
   * Supplier delete
   */
  export type SupplierDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter which Supplier to delete.
     */
    where: SupplierWhereUniqueInput
  }

  /**
   * Supplier deleteMany
   */
  export type SupplierDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Suppliers to delete
     */
    where?: SupplierWhereInput
    /**
     * Limit how many Suppliers to delete.
     */
    limit?: number
  }

  /**
   * Supplier.buku_besars
   */
  export type Supplier$buku_besarsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    where?: BukuBesarWhereInput
    orderBy?: BukuBesarOrderByWithRelationInput | BukuBesarOrderByWithRelationInput[]
    cursor?: BukuBesarWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BukuBesarScalarFieldEnum | BukuBesarScalarFieldEnum[]
  }

  /**
   * Supplier.jurnals
   */
  export type Supplier$jurnalsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    where?: JurnalWhereInput
    orderBy?: JurnalOrderByWithRelationInput | JurnalOrderByWithRelationInput[]
    cursor?: JurnalWhereUniqueInput
    take?: number
    skip?: number
    distinct?: JurnalScalarFieldEnum | JurnalScalarFieldEnum[]
  }

  /**
   * Supplier.pesanan_pembelian
   */
  export type Supplier$pesanan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    where?: PesananPembelianWhereInput
    orderBy?: PesananPembelianOrderByWithRelationInput | PesananPembelianOrderByWithRelationInput[]
    cursor?: PesananPembelianWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PesananPembelianScalarFieldEnum | PesananPembelianScalarFieldEnum[]
  }

  /**
   * Supplier.permintaanPembelian
   */
  export type Supplier$permintaanPembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
    where?: PermintaanPembelianWhereInput
    orderBy?: PermintaanPembelianOrderByWithRelationInput | PermintaanPembelianOrderByWithRelationInput[]
    cursor?: PermintaanPembelianWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PermintaanPembelianScalarFieldEnum | PermintaanPembelianScalarFieldEnum[]
  }

  /**
   * Supplier.faktur
   */
  export type Supplier$fakturArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    where?: FakturWhereInput
    orderBy?: FakturOrderByWithRelationInput | FakturOrderByWithRelationInput[]
    cursor?: FakturWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FakturScalarFieldEnum | FakturScalarFieldEnum[]
  }

  /**
   * Supplier.pembayaran
   */
  export type Supplier$pembayaranArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    where?: PembayaranWhereInput
    orderBy?: PembayaranOrderByWithRelationInput | PembayaranOrderByWithRelationInput[]
    cursor?: PembayaranWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PembayaranScalarFieldEnum | PembayaranScalarFieldEnum[]
  }

  /**
   * Supplier without action
   */
  export type SupplierDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
  }


  /**
   * Model PermintaanPembelian
   */

  export type AggregatePermintaanPembelian = {
    _count: PermintaanPembelianCountAggregateOutputType | null
    _avg: PermintaanPembelianAvgAggregateOutputType | null
    _sum: PermintaanPembelianSumAggregateOutputType | null
    _min: PermintaanPembelianMinAggregateOutputType | null
    _max: PermintaanPembelianMaxAggregateOutputType | null
  }

  export type PermintaanPembelianAvgAggregateOutputType = {
    harga: number | null
    qty: number | null
    total: number | null
  }

  export type PermintaanPembelianSumAggregateOutputType = {
    harga: number | null
    qty: number | null
    total: number | null
  }

  export type PermintaanPembelianMinAggregateOutputType = {
    id: string | null
    nama_produk: string | null
    harga: number | null
    qty: number | null
    total: number | null
    id_supplier: string | null
    created_at: Date | null
    deleted_at: Date | null
  }

  export type PermintaanPembelianMaxAggregateOutputType = {
    id: string | null
    nama_produk: string | null
    harga: number | null
    qty: number | null
    total: number | null
    id_supplier: string | null
    created_at: Date | null
    deleted_at: Date | null
  }

  export type PermintaanPembelianCountAggregateOutputType = {
    id: number
    nama_produk: number
    harga: number
    qty: number
    total: number
    id_supplier: number
    created_at: number
    deleted_at: number
    _all: number
  }


  export type PermintaanPembelianAvgAggregateInputType = {
    harga?: true
    qty?: true
    total?: true
  }

  export type PermintaanPembelianSumAggregateInputType = {
    harga?: true
    qty?: true
    total?: true
  }

  export type PermintaanPembelianMinAggregateInputType = {
    id?: true
    nama_produk?: true
    harga?: true
    qty?: true
    total?: true
    id_supplier?: true
    created_at?: true
    deleted_at?: true
  }

  export type PermintaanPembelianMaxAggregateInputType = {
    id?: true
    nama_produk?: true
    harga?: true
    qty?: true
    total?: true
    id_supplier?: true
    created_at?: true
    deleted_at?: true
  }

  export type PermintaanPembelianCountAggregateInputType = {
    id?: true
    nama_produk?: true
    harga?: true
    qty?: true
    total?: true
    id_supplier?: true
    created_at?: true
    deleted_at?: true
    _all?: true
  }

  export type PermintaanPembelianAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PermintaanPembelian to aggregate.
     */
    where?: PermintaanPembelianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PermintaanPembelians to fetch.
     */
    orderBy?: PermintaanPembelianOrderByWithRelationInput | PermintaanPembelianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PermintaanPembelianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PermintaanPembelians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PermintaanPembelians.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PermintaanPembelians
    **/
    _count?: true | PermintaanPembelianCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PermintaanPembelianAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PermintaanPembelianSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PermintaanPembelianMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PermintaanPembelianMaxAggregateInputType
  }

  export type GetPermintaanPembelianAggregateType<T extends PermintaanPembelianAggregateArgs> = {
        [P in keyof T & keyof AggregatePermintaanPembelian]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePermintaanPembelian[P]>
      : GetScalarType<T[P], AggregatePermintaanPembelian[P]>
  }




  export type PermintaanPembelianGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PermintaanPembelianWhereInput
    orderBy?: PermintaanPembelianOrderByWithAggregationInput | PermintaanPembelianOrderByWithAggregationInput[]
    by: PermintaanPembelianScalarFieldEnum[] | PermintaanPembelianScalarFieldEnum
    having?: PermintaanPembelianScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PermintaanPembelianCountAggregateInputType | true
    _avg?: PermintaanPembelianAvgAggregateInputType
    _sum?: PermintaanPembelianSumAggregateInputType
    _min?: PermintaanPembelianMinAggregateInputType
    _max?: PermintaanPembelianMaxAggregateInputType
  }

  export type PermintaanPembelianGroupByOutputType = {
    id: string
    nama_produk: string
    harga: number
    qty: number
    total: number
    id_supplier: string | null
    created_at: Date
    deleted_at: Date | null
    _count: PermintaanPembelianCountAggregateOutputType | null
    _avg: PermintaanPembelianAvgAggregateOutputType | null
    _sum: PermintaanPembelianSumAggregateOutputType | null
    _min: PermintaanPembelianMinAggregateOutputType | null
    _max: PermintaanPembelianMaxAggregateOutputType | null
  }

  type GetPermintaanPembelianGroupByPayload<T extends PermintaanPembelianGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PermintaanPembelianGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PermintaanPembelianGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PermintaanPembelianGroupByOutputType[P]>
            : GetScalarType<T[P], PermintaanPembelianGroupByOutputType[P]>
        }
      >
    >


  export type PermintaanPembelianSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama_produk?: boolean
    harga?: boolean
    qty?: boolean
    total?: boolean
    id_supplier?: boolean
    created_at?: boolean
    deleted_at?: boolean
    pesanan_pembelian?: boolean | PermintaanPembelian$pesanan_pembelianArgs<ExtArgs>
    supplier?: boolean | PermintaanPembelian$supplierArgs<ExtArgs>
    _count?: boolean | PermintaanPembelianCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["permintaanPembelian"]>

  export type PermintaanPembelianSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama_produk?: boolean
    harga?: boolean
    qty?: boolean
    total?: boolean
    id_supplier?: boolean
    created_at?: boolean
    deleted_at?: boolean
    supplier?: boolean | PermintaanPembelian$supplierArgs<ExtArgs>
  }, ExtArgs["result"]["permintaanPembelian"]>

  export type PermintaanPembelianSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama_produk?: boolean
    harga?: boolean
    qty?: boolean
    total?: boolean
    id_supplier?: boolean
    created_at?: boolean
    deleted_at?: boolean
    supplier?: boolean | PermintaanPembelian$supplierArgs<ExtArgs>
  }, ExtArgs["result"]["permintaanPembelian"]>

  export type PermintaanPembelianSelectScalar = {
    id?: boolean
    nama_produk?: boolean
    harga?: boolean
    qty?: boolean
    total?: boolean
    id_supplier?: boolean
    created_at?: boolean
    deleted_at?: boolean
  }

  export type PermintaanPembelianOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nama_produk" | "harga" | "qty" | "total" | "id_supplier" | "created_at" | "deleted_at", ExtArgs["result"]["permintaanPembelian"]>
  export type PermintaanPembelianInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pesanan_pembelian?: boolean | PermintaanPembelian$pesanan_pembelianArgs<ExtArgs>
    supplier?: boolean | PermintaanPembelian$supplierArgs<ExtArgs>
    _count?: boolean | PermintaanPembelianCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PermintaanPembelianIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    supplier?: boolean | PermintaanPembelian$supplierArgs<ExtArgs>
  }
  export type PermintaanPembelianIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    supplier?: boolean | PermintaanPembelian$supplierArgs<ExtArgs>
  }

  export type $PermintaanPembelianPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PermintaanPembelian"
    objects: {
      pesanan_pembelian: Prisma.$PesananPembelianPayload<ExtArgs>[]
      supplier: Prisma.$SupplierPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nama_produk: string
      harga: number
      qty: number
      total: number
      id_supplier: string | null
      created_at: Date
      deleted_at: Date | null
    }, ExtArgs["result"]["permintaanPembelian"]>
    composites: {}
  }

  type PermintaanPembelianGetPayload<S extends boolean | null | undefined | PermintaanPembelianDefaultArgs> = $Result.GetResult<Prisma.$PermintaanPembelianPayload, S>

  type PermintaanPembelianCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PermintaanPembelianFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PermintaanPembelianCountAggregateInputType | true
    }

  export interface PermintaanPembelianDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PermintaanPembelian'], meta: { name: 'PermintaanPembelian' } }
    /**
     * Find zero or one PermintaanPembelian that matches the filter.
     * @param {PermintaanPembelianFindUniqueArgs} args - Arguments to find a PermintaanPembelian
     * @example
     * // Get one PermintaanPembelian
     * const permintaanPembelian = await prisma.permintaanPembelian.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PermintaanPembelianFindUniqueArgs>(args: SelectSubset<T, PermintaanPembelianFindUniqueArgs<ExtArgs>>): Prisma__PermintaanPembelianClient<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PermintaanPembelian that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PermintaanPembelianFindUniqueOrThrowArgs} args - Arguments to find a PermintaanPembelian
     * @example
     * // Get one PermintaanPembelian
     * const permintaanPembelian = await prisma.permintaanPembelian.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PermintaanPembelianFindUniqueOrThrowArgs>(args: SelectSubset<T, PermintaanPembelianFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PermintaanPembelianClient<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PermintaanPembelian that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PermintaanPembelianFindFirstArgs} args - Arguments to find a PermintaanPembelian
     * @example
     * // Get one PermintaanPembelian
     * const permintaanPembelian = await prisma.permintaanPembelian.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PermintaanPembelianFindFirstArgs>(args?: SelectSubset<T, PermintaanPembelianFindFirstArgs<ExtArgs>>): Prisma__PermintaanPembelianClient<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PermintaanPembelian that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PermintaanPembelianFindFirstOrThrowArgs} args - Arguments to find a PermintaanPembelian
     * @example
     * // Get one PermintaanPembelian
     * const permintaanPembelian = await prisma.permintaanPembelian.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PermintaanPembelianFindFirstOrThrowArgs>(args?: SelectSubset<T, PermintaanPembelianFindFirstOrThrowArgs<ExtArgs>>): Prisma__PermintaanPembelianClient<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PermintaanPembelians that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PermintaanPembelianFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PermintaanPembelians
     * const permintaanPembelians = await prisma.permintaanPembelian.findMany()
     * 
     * // Get first 10 PermintaanPembelians
     * const permintaanPembelians = await prisma.permintaanPembelian.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const permintaanPembelianWithIdOnly = await prisma.permintaanPembelian.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PermintaanPembelianFindManyArgs>(args?: SelectSubset<T, PermintaanPembelianFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PermintaanPembelian.
     * @param {PermintaanPembelianCreateArgs} args - Arguments to create a PermintaanPembelian.
     * @example
     * // Create one PermintaanPembelian
     * const PermintaanPembelian = await prisma.permintaanPembelian.create({
     *   data: {
     *     // ... data to create a PermintaanPembelian
     *   }
     * })
     * 
     */
    create<T extends PermintaanPembelianCreateArgs>(args: SelectSubset<T, PermintaanPembelianCreateArgs<ExtArgs>>): Prisma__PermintaanPembelianClient<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PermintaanPembelians.
     * @param {PermintaanPembelianCreateManyArgs} args - Arguments to create many PermintaanPembelians.
     * @example
     * // Create many PermintaanPembelians
     * const permintaanPembelian = await prisma.permintaanPembelian.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PermintaanPembelianCreateManyArgs>(args?: SelectSubset<T, PermintaanPembelianCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PermintaanPembelians and returns the data saved in the database.
     * @param {PermintaanPembelianCreateManyAndReturnArgs} args - Arguments to create many PermintaanPembelians.
     * @example
     * // Create many PermintaanPembelians
     * const permintaanPembelian = await prisma.permintaanPembelian.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PermintaanPembelians and only return the `id`
     * const permintaanPembelianWithIdOnly = await prisma.permintaanPembelian.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PermintaanPembelianCreateManyAndReturnArgs>(args?: SelectSubset<T, PermintaanPembelianCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PermintaanPembelian.
     * @param {PermintaanPembelianDeleteArgs} args - Arguments to delete one PermintaanPembelian.
     * @example
     * // Delete one PermintaanPembelian
     * const PermintaanPembelian = await prisma.permintaanPembelian.delete({
     *   where: {
     *     // ... filter to delete one PermintaanPembelian
     *   }
     * })
     * 
     */
    delete<T extends PermintaanPembelianDeleteArgs>(args: SelectSubset<T, PermintaanPembelianDeleteArgs<ExtArgs>>): Prisma__PermintaanPembelianClient<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PermintaanPembelian.
     * @param {PermintaanPembelianUpdateArgs} args - Arguments to update one PermintaanPembelian.
     * @example
     * // Update one PermintaanPembelian
     * const permintaanPembelian = await prisma.permintaanPembelian.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PermintaanPembelianUpdateArgs>(args: SelectSubset<T, PermintaanPembelianUpdateArgs<ExtArgs>>): Prisma__PermintaanPembelianClient<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PermintaanPembelians.
     * @param {PermintaanPembelianDeleteManyArgs} args - Arguments to filter PermintaanPembelians to delete.
     * @example
     * // Delete a few PermintaanPembelians
     * const { count } = await prisma.permintaanPembelian.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PermintaanPembelianDeleteManyArgs>(args?: SelectSubset<T, PermintaanPembelianDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PermintaanPembelians.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PermintaanPembelianUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PermintaanPembelians
     * const permintaanPembelian = await prisma.permintaanPembelian.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PermintaanPembelianUpdateManyArgs>(args: SelectSubset<T, PermintaanPembelianUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PermintaanPembelians and returns the data updated in the database.
     * @param {PermintaanPembelianUpdateManyAndReturnArgs} args - Arguments to update many PermintaanPembelians.
     * @example
     * // Update many PermintaanPembelians
     * const permintaanPembelian = await prisma.permintaanPembelian.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PermintaanPembelians and only return the `id`
     * const permintaanPembelianWithIdOnly = await prisma.permintaanPembelian.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PermintaanPembelianUpdateManyAndReturnArgs>(args: SelectSubset<T, PermintaanPembelianUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PermintaanPembelian.
     * @param {PermintaanPembelianUpsertArgs} args - Arguments to update or create a PermintaanPembelian.
     * @example
     * // Update or create a PermintaanPembelian
     * const permintaanPembelian = await prisma.permintaanPembelian.upsert({
     *   create: {
     *     // ... data to create a PermintaanPembelian
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PermintaanPembelian we want to update
     *   }
     * })
     */
    upsert<T extends PermintaanPembelianUpsertArgs>(args: SelectSubset<T, PermintaanPembelianUpsertArgs<ExtArgs>>): Prisma__PermintaanPembelianClient<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PermintaanPembelians.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PermintaanPembelianCountArgs} args - Arguments to filter PermintaanPembelians to count.
     * @example
     * // Count the number of PermintaanPembelians
     * const count = await prisma.permintaanPembelian.count({
     *   where: {
     *     // ... the filter for the PermintaanPembelians we want to count
     *   }
     * })
    **/
    count<T extends PermintaanPembelianCountArgs>(
      args?: Subset<T, PermintaanPembelianCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PermintaanPembelianCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PermintaanPembelian.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PermintaanPembelianAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PermintaanPembelianAggregateArgs>(args: Subset<T, PermintaanPembelianAggregateArgs>): Prisma.PrismaPromise<GetPermintaanPembelianAggregateType<T>>

    /**
     * Group by PermintaanPembelian.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PermintaanPembelianGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PermintaanPembelianGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PermintaanPembelianGroupByArgs['orderBy'] }
        : { orderBy?: PermintaanPembelianGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PermintaanPembelianGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPermintaanPembelianGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PermintaanPembelian model
   */
  readonly fields: PermintaanPembelianFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PermintaanPembelian.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PermintaanPembelianClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    pesanan_pembelian<T extends PermintaanPembelian$pesanan_pembelianArgs<ExtArgs> = {}>(args?: Subset<T, PermintaanPembelian$pesanan_pembelianArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    supplier<T extends PermintaanPembelian$supplierArgs<ExtArgs> = {}>(args?: Subset<T, PermintaanPembelian$supplierArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PermintaanPembelian model
   */
  interface PermintaanPembelianFieldRefs {
    readonly id: FieldRef<"PermintaanPembelian", 'String'>
    readonly nama_produk: FieldRef<"PermintaanPembelian", 'String'>
    readonly harga: FieldRef<"PermintaanPembelian", 'Int'>
    readonly qty: FieldRef<"PermintaanPembelian", 'Int'>
    readonly total: FieldRef<"PermintaanPembelian", 'Int'>
    readonly id_supplier: FieldRef<"PermintaanPembelian", 'String'>
    readonly created_at: FieldRef<"PermintaanPembelian", 'DateTime'>
    readonly deleted_at: FieldRef<"PermintaanPembelian", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PermintaanPembelian findUnique
   */
  export type PermintaanPembelianFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
    /**
     * Filter, which PermintaanPembelian to fetch.
     */
    where: PermintaanPembelianWhereUniqueInput
  }

  /**
   * PermintaanPembelian findUniqueOrThrow
   */
  export type PermintaanPembelianFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
    /**
     * Filter, which PermintaanPembelian to fetch.
     */
    where: PermintaanPembelianWhereUniqueInput
  }

  /**
   * PermintaanPembelian findFirst
   */
  export type PermintaanPembelianFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
    /**
     * Filter, which PermintaanPembelian to fetch.
     */
    where?: PermintaanPembelianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PermintaanPembelians to fetch.
     */
    orderBy?: PermintaanPembelianOrderByWithRelationInput | PermintaanPembelianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PermintaanPembelians.
     */
    cursor?: PermintaanPembelianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PermintaanPembelians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PermintaanPembelians.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PermintaanPembelians.
     */
    distinct?: PermintaanPembelianScalarFieldEnum | PermintaanPembelianScalarFieldEnum[]
  }

  /**
   * PermintaanPembelian findFirstOrThrow
   */
  export type PermintaanPembelianFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
    /**
     * Filter, which PermintaanPembelian to fetch.
     */
    where?: PermintaanPembelianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PermintaanPembelians to fetch.
     */
    orderBy?: PermintaanPembelianOrderByWithRelationInput | PermintaanPembelianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PermintaanPembelians.
     */
    cursor?: PermintaanPembelianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PermintaanPembelians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PermintaanPembelians.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PermintaanPembelians.
     */
    distinct?: PermintaanPembelianScalarFieldEnum | PermintaanPembelianScalarFieldEnum[]
  }

  /**
   * PermintaanPembelian findMany
   */
  export type PermintaanPembelianFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
    /**
     * Filter, which PermintaanPembelians to fetch.
     */
    where?: PermintaanPembelianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PermintaanPembelians to fetch.
     */
    orderBy?: PermintaanPembelianOrderByWithRelationInput | PermintaanPembelianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PermintaanPembelians.
     */
    cursor?: PermintaanPembelianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PermintaanPembelians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PermintaanPembelians.
     */
    skip?: number
    distinct?: PermintaanPembelianScalarFieldEnum | PermintaanPembelianScalarFieldEnum[]
  }

  /**
   * PermintaanPembelian create
   */
  export type PermintaanPembelianCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
    /**
     * The data needed to create a PermintaanPembelian.
     */
    data: XOR<PermintaanPembelianCreateInput, PermintaanPembelianUncheckedCreateInput>
  }

  /**
   * PermintaanPembelian createMany
   */
  export type PermintaanPembelianCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PermintaanPembelians.
     */
    data: PermintaanPembelianCreateManyInput | PermintaanPembelianCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PermintaanPembelian createManyAndReturn
   */
  export type PermintaanPembelianCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * The data used to create many PermintaanPembelians.
     */
    data: PermintaanPembelianCreateManyInput | PermintaanPembelianCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PermintaanPembelian update
   */
  export type PermintaanPembelianUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
    /**
     * The data needed to update a PermintaanPembelian.
     */
    data: XOR<PermintaanPembelianUpdateInput, PermintaanPembelianUncheckedUpdateInput>
    /**
     * Choose, which PermintaanPembelian to update.
     */
    where: PermintaanPembelianWhereUniqueInput
  }

  /**
   * PermintaanPembelian updateMany
   */
  export type PermintaanPembelianUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PermintaanPembelians.
     */
    data: XOR<PermintaanPembelianUpdateManyMutationInput, PermintaanPembelianUncheckedUpdateManyInput>
    /**
     * Filter which PermintaanPembelians to update
     */
    where?: PermintaanPembelianWhereInput
    /**
     * Limit how many PermintaanPembelians to update.
     */
    limit?: number
  }

  /**
   * PermintaanPembelian updateManyAndReturn
   */
  export type PermintaanPembelianUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * The data used to update PermintaanPembelians.
     */
    data: XOR<PermintaanPembelianUpdateManyMutationInput, PermintaanPembelianUncheckedUpdateManyInput>
    /**
     * Filter which PermintaanPembelians to update
     */
    where?: PermintaanPembelianWhereInput
    /**
     * Limit how many PermintaanPembelians to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PermintaanPembelian upsert
   */
  export type PermintaanPembelianUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
    /**
     * The filter to search for the PermintaanPembelian to update in case it exists.
     */
    where: PermintaanPembelianWhereUniqueInput
    /**
     * In case the PermintaanPembelian found by the `where` argument doesn't exist, create a new PermintaanPembelian with this data.
     */
    create: XOR<PermintaanPembelianCreateInput, PermintaanPembelianUncheckedCreateInput>
    /**
     * In case the PermintaanPembelian was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PermintaanPembelianUpdateInput, PermintaanPembelianUncheckedUpdateInput>
  }

  /**
   * PermintaanPembelian delete
   */
  export type PermintaanPembelianDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
    /**
     * Filter which PermintaanPembelian to delete.
     */
    where: PermintaanPembelianWhereUniqueInput
  }

  /**
   * PermintaanPembelian deleteMany
   */
  export type PermintaanPembelianDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PermintaanPembelians to delete
     */
    where?: PermintaanPembelianWhereInput
    /**
     * Limit how many PermintaanPembelians to delete.
     */
    limit?: number
  }

  /**
   * PermintaanPembelian.pesanan_pembelian
   */
  export type PermintaanPembelian$pesanan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    where?: PesananPembelianWhereInput
    orderBy?: PesananPembelianOrderByWithRelationInput | PesananPembelianOrderByWithRelationInput[]
    cursor?: PesananPembelianWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PesananPembelianScalarFieldEnum | PesananPembelianScalarFieldEnum[]
  }

  /**
   * PermintaanPembelian.supplier
   */
  export type PermintaanPembelian$supplierArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    where?: SupplierWhereInput
  }

  /**
   * PermintaanPembelian without action
   */
  export type PermintaanPembelianDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
  }


  /**
   * Model PesananPembelian
   */

  export type AggregatePesananPembelian = {
    _count: PesananPembelianCountAggregateOutputType | null
    _avg: PesananPembelianAvgAggregateOutputType | null
    _sum: PesananPembelianSumAggregateOutputType | null
    _min: PesananPembelianMinAggregateOutputType | null
    _max: PesananPembelianMaxAggregateOutputType | null
  }

  export type PesananPembelianAvgAggregateOutputType = {
    total: number | null
    nominal_pembayaran: number | null
  }

  export type PesananPembelianSumAggregateOutputType = {
    total: number | null
    nominal_pembayaran: number | null
  }

  export type PesananPembelianMinAggregateOutputType = {
    id: string | null
    id_akun: string | null
    id_supplier: string | null
    id_permintaan_pembelian: string | null
    invoice: string | null
    nama_pesanan: string | null
    total: number | null
    tipe_pembayaran: $Enums.TipePembayaran | null
    nominal_pembayaran: number | null
    tanggal_jatuh_tempo: Date | null
    created_at: Date | null
  }

  export type PesananPembelianMaxAggregateOutputType = {
    id: string | null
    id_akun: string | null
    id_supplier: string | null
    id_permintaan_pembelian: string | null
    invoice: string | null
    nama_pesanan: string | null
    total: number | null
    tipe_pembayaran: $Enums.TipePembayaran | null
    nominal_pembayaran: number | null
    tanggal_jatuh_tempo: Date | null
    created_at: Date | null
  }

  export type PesananPembelianCountAggregateOutputType = {
    id: number
    id_akun: number
    id_supplier: number
    id_permintaan_pembelian: number
    invoice: number
    nama_pesanan: number
    total: number
    tipe_pembayaran: number
    nominal_pembayaran: number
    tanggal_jatuh_tempo: number
    created_at: number
    _all: number
  }


  export type PesananPembelianAvgAggregateInputType = {
    total?: true
    nominal_pembayaran?: true
  }

  export type PesananPembelianSumAggregateInputType = {
    total?: true
    nominal_pembayaran?: true
  }

  export type PesananPembelianMinAggregateInputType = {
    id?: true
    id_akun?: true
    id_supplier?: true
    id_permintaan_pembelian?: true
    invoice?: true
    nama_pesanan?: true
    total?: true
    tipe_pembayaran?: true
    nominal_pembayaran?: true
    tanggal_jatuh_tempo?: true
    created_at?: true
  }

  export type PesananPembelianMaxAggregateInputType = {
    id?: true
    id_akun?: true
    id_supplier?: true
    id_permintaan_pembelian?: true
    invoice?: true
    nama_pesanan?: true
    total?: true
    tipe_pembayaran?: true
    nominal_pembayaran?: true
    tanggal_jatuh_tempo?: true
    created_at?: true
  }

  export type PesananPembelianCountAggregateInputType = {
    id?: true
    id_akun?: true
    id_supplier?: true
    id_permintaan_pembelian?: true
    invoice?: true
    nama_pesanan?: true
    total?: true
    tipe_pembayaran?: true
    nominal_pembayaran?: true
    tanggal_jatuh_tempo?: true
    created_at?: true
    _all?: true
  }

  export type PesananPembelianAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PesananPembelian to aggregate.
     */
    where?: PesananPembelianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PesananPembelians to fetch.
     */
    orderBy?: PesananPembelianOrderByWithRelationInput | PesananPembelianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PesananPembelianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PesananPembelians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PesananPembelians.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PesananPembelians
    **/
    _count?: true | PesananPembelianCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PesananPembelianAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PesananPembelianSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PesananPembelianMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PesananPembelianMaxAggregateInputType
  }

  export type GetPesananPembelianAggregateType<T extends PesananPembelianAggregateArgs> = {
        [P in keyof T & keyof AggregatePesananPembelian]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePesananPembelian[P]>
      : GetScalarType<T[P], AggregatePesananPembelian[P]>
  }




  export type PesananPembelianGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PesananPembelianWhereInput
    orderBy?: PesananPembelianOrderByWithAggregationInput | PesananPembelianOrderByWithAggregationInput[]
    by: PesananPembelianScalarFieldEnum[] | PesananPembelianScalarFieldEnum
    having?: PesananPembelianScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PesananPembelianCountAggregateInputType | true
    _avg?: PesananPembelianAvgAggregateInputType
    _sum?: PesananPembelianSumAggregateInputType
    _min?: PesananPembelianMinAggregateInputType
    _max?: PesananPembelianMaxAggregateInputType
  }

  export type PesananPembelianGroupByOutputType = {
    id: string
    id_akun: string | null
    id_supplier: string | null
    id_permintaan_pembelian: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date
    created_at: Date
    _count: PesananPembelianCountAggregateOutputType | null
    _avg: PesananPembelianAvgAggregateOutputType | null
    _sum: PesananPembelianSumAggregateOutputType | null
    _min: PesananPembelianMinAggregateOutputType | null
    _max: PesananPembelianMaxAggregateOutputType | null
  }

  type GetPesananPembelianGroupByPayload<T extends PesananPembelianGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PesananPembelianGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PesananPembelianGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PesananPembelianGroupByOutputType[P]>
            : GetScalarType<T[P], PesananPembelianGroupByOutputType[P]>
        }
      >
    >


  export type PesananPembelianSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_akun?: boolean
    id_supplier?: boolean
    id_permintaan_pembelian?: boolean
    invoice?: boolean
    nama_pesanan?: boolean
    total?: boolean
    tipe_pembayaran?: boolean
    nominal_pembayaran?: boolean
    tanggal_jatuh_tempo?: boolean
    created_at?: boolean
    akun?: boolean | PesananPembelian$akunArgs<ExtArgs>
    supplier?: boolean | PesananPembelian$supplierArgs<ExtArgs>
    permintaan_pembelian?: boolean | PesananPembelian$permintaan_pembelianArgs<ExtArgs>
    buku_besar?: boolean | PesananPembelian$buku_besarArgs<ExtArgs>
    jurnal?: boolean | PesananPembelian$jurnalArgs<ExtArgs>
    pembayaran?: boolean | PesananPembelian$pembayaranArgs<ExtArgs>
    penerimaan_barang?: boolean | PesananPembelian$penerimaan_barangArgs<ExtArgs>
    faktur?: boolean | PesananPembelian$fakturArgs<ExtArgs>
    _count?: boolean | PesananPembelianCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pesananPembelian"]>

  export type PesananPembelianSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_akun?: boolean
    id_supplier?: boolean
    id_permintaan_pembelian?: boolean
    invoice?: boolean
    nama_pesanan?: boolean
    total?: boolean
    tipe_pembayaran?: boolean
    nominal_pembayaran?: boolean
    tanggal_jatuh_tempo?: boolean
    created_at?: boolean
    akun?: boolean | PesananPembelian$akunArgs<ExtArgs>
    supplier?: boolean | PesananPembelian$supplierArgs<ExtArgs>
    permintaan_pembelian?: boolean | PesananPembelian$permintaan_pembelianArgs<ExtArgs>
  }, ExtArgs["result"]["pesananPembelian"]>

  export type PesananPembelianSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_akun?: boolean
    id_supplier?: boolean
    id_permintaan_pembelian?: boolean
    invoice?: boolean
    nama_pesanan?: boolean
    total?: boolean
    tipe_pembayaran?: boolean
    nominal_pembayaran?: boolean
    tanggal_jatuh_tempo?: boolean
    created_at?: boolean
    akun?: boolean | PesananPembelian$akunArgs<ExtArgs>
    supplier?: boolean | PesananPembelian$supplierArgs<ExtArgs>
    permintaan_pembelian?: boolean | PesananPembelian$permintaan_pembelianArgs<ExtArgs>
  }, ExtArgs["result"]["pesananPembelian"]>

  export type PesananPembelianSelectScalar = {
    id?: boolean
    id_akun?: boolean
    id_supplier?: boolean
    id_permintaan_pembelian?: boolean
    invoice?: boolean
    nama_pesanan?: boolean
    total?: boolean
    tipe_pembayaran?: boolean
    nominal_pembayaran?: boolean
    tanggal_jatuh_tempo?: boolean
    created_at?: boolean
  }

  export type PesananPembelianOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "id_akun" | "id_supplier" | "id_permintaan_pembelian" | "invoice" | "nama_pesanan" | "total" | "tipe_pembayaran" | "nominal_pembayaran" | "tanggal_jatuh_tempo" | "created_at", ExtArgs["result"]["pesananPembelian"]>
  export type PesananPembelianInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    akun?: boolean | PesananPembelian$akunArgs<ExtArgs>
    supplier?: boolean | PesananPembelian$supplierArgs<ExtArgs>
    permintaan_pembelian?: boolean | PesananPembelian$permintaan_pembelianArgs<ExtArgs>
    buku_besar?: boolean | PesananPembelian$buku_besarArgs<ExtArgs>
    jurnal?: boolean | PesananPembelian$jurnalArgs<ExtArgs>
    pembayaran?: boolean | PesananPembelian$pembayaranArgs<ExtArgs>
    penerimaan_barang?: boolean | PesananPembelian$penerimaan_barangArgs<ExtArgs>
    faktur?: boolean | PesananPembelian$fakturArgs<ExtArgs>
    _count?: boolean | PesananPembelianCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PesananPembelianIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    akun?: boolean | PesananPembelian$akunArgs<ExtArgs>
    supplier?: boolean | PesananPembelian$supplierArgs<ExtArgs>
    permintaan_pembelian?: boolean | PesananPembelian$permintaan_pembelianArgs<ExtArgs>
  }
  export type PesananPembelianIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    akun?: boolean | PesananPembelian$akunArgs<ExtArgs>
    supplier?: boolean | PesananPembelian$supplierArgs<ExtArgs>
    permintaan_pembelian?: boolean | PesananPembelian$permintaan_pembelianArgs<ExtArgs>
  }

  export type $PesananPembelianPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PesananPembelian"
    objects: {
      akun: Prisma.$AkunPayload<ExtArgs> | null
      supplier: Prisma.$SupplierPayload<ExtArgs> | null
      permintaan_pembelian: Prisma.$PermintaanPembelianPayload<ExtArgs> | null
      buku_besar: Prisma.$BukuBesarPayload<ExtArgs>[]
      jurnal: Prisma.$JurnalPayload<ExtArgs>[]
      pembayaran: Prisma.$PembayaranPayload<ExtArgs>[]
      penerimaan_barang: Prisma.$PenerimaanBarangPayload<ExtArgs>[]
      faktur: Prisma.$FakturPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      id_akun: string | null
      id_supplier: string | null
      id_permintaan_pembelian: string | null
      invoice: string
      nama_pesanan: string
      total: number
      tipe_pembayaran: $Enums.TipePembayaran
      nominal_pembayaran: number
      tanggal_jatuh_tempo: Date
      created_at: Date
    }, ExtArgs["result"]["pesananPembelian"]>
    composites: {}
  }

  type PesananPembelianGetPayload<S extends boolean | null | undefined | PesananPembelianDefaultArgs> = $Result.GetResult<Prisma.$PesananPembelianPayload, S>

  type PesananPembelianCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PesananPembelianFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PesananPembelianCountAggregateInputType | true
    }

  export interface PesananPembelianDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PesananPembelian'], meta: { name: 'PesananPembelian' } }
    /**
     * Find zero or one PesananPembelian that matches the filter.
     * @param {PesananPembelianFindUniqueArgs} args - Arguments to find a PesananPembelian
     * @example
     * // Get one PesananPembelian
     * const pesananPembelian = await prisma.pesananPembelian.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PesananPembelianFindUniqueArgs>(args: SelectSubset<T, PesananPembelianFindUniqueArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PesananPembelian that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PesananPembelianFindUniqueOrThrowArgs} args - Arguments to find a PesananPembelian
     * @example
     * // Get one PesananPembelian
     * const pesananPembelian = await prisma.pesananPembelian.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PesananPembelianFindUniqueOrThrowArgs>(args: SelectSubset<T, PesananPembelianFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PesananPembelian that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PesananPembelianFindFirstArgs} args - Arguments to find a PesananPembelian
     * @example
     * // Get one PesananPembelian
     * const pesananPembelian = await prisma.pesananPembelian.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PesananPembelianFindFirstArgs>(args?: SelectSubset<T, PesananPembelianFindFirstArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PesananPembelian that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PesananPembelianFindFirstOrThrowArgs} args - Arguments to find a PesananPembelian
     * @example
     * // Get one PesananPembelian
     * const pesananPembelian = await prisma.pesananPembelian.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PesananPembelianFindFirstOrThrowArgs>(args?: SelectSubset<T, PesananPembelianFindFirstOrThrowArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PesananPembelians that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PesananPembelianFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PesananPembelians
     * const pesananPembelians = await prisma.pesananPembelian.findMany()
     * 
     * // Get first 10 PesananPembelians
     * const pesananPembelians = await prisma.pesananPembelian.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pesananPembelianWithIdOnly = await prisma.pesananPembelian.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PesananPembelianFindManyArgs>(args?: SelectSubset<T, PesananPembelianFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PesananPembelian.
     * @param {PesananPembelianCreateArgs} args - Arguments to create a PesananPembelian.
     * @example
     * // Create one PesananPembelian
     * const PesananPembelian = await prisma.pesananPembelian.create({
     *   data: {
     *     // ... data to create a PesananPembelian
     *   }
     * })
     * 
     */
    create<T extends PesananPembelianCreateArgs>(args: SelectSubset<T, PesananPembelianCreateArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PesananPembelians.
     * @param {PesananPembelianCreateManyArgs} args - Arguments to create many PesananPembelians.
     * @example
     * // Create many PesananPembelians
     * const pesananPembelian = await prisma.pesananPembelian.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PesananPembelianCreateManyArgs>(args?: SelectSubset<T, PesananPembelianCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PesananPembelians and returns the data saved in the database.
     * @param {PesananPembelianCreateManyAndReturnArgs} args - Arguments to create many PesananPembelians.
     * @example
     * // Create many PesananPembelians
     * const pesananPembelian = await prisma.pesananPembelian.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PesananPembelians and only return the `id`
     * const pesananPembelianWithIdOnly = await prisma.pesananPembelian.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PesananPembelianCreateManyAndReturnArgs>(args?: SelectSubset<T, PesananPembelianCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PesananPembelian.
     * @param {PesananPembelianDeleteArgs} args - Arguments to delete one PesananPembelian.
     * @example
     * // Delete one PesananPembelian
     * const PesananPembelian = await prisma.pesananPembelian.delete({
     *   where: {
     *     // ... filter to delete one PesananPembelian
     *   }
     * })
     * 
     */
    delete<T extends PesananPembelianDeleteArgs>(args: SelectSubset<T, PesananPembelianDeleteArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PesananPembelian.
     * @param {PesananPembelianUpdateArgs} args - Arguments to update one PesananPembelian.
     * @example
     * // Update one PesananPembelian
     * const pesananPembelian = await prisma.pesananPembelian.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PesananPembelianUpdateArgs>(args: SelectSubset<T, PesananPembelianUpdateArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PesananPembelians.
     * @param {PesananPembelianDeleteManyArgs} args - Arguments to filter PesananPembelians to delete.
     * @example
     * // Delete a few PesananPembelians
     * const { count } = await prisma.pesananPembelian.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PesananPembelianDeleteManyArgs>(args?: SelectSubset<T, PesananPembelianDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PesananPembelians.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PesananPembelianUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PesananPembelians
     * const pesananPembelian = await prisma.pesananPembelian.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PesananPembelianUpdateManyArgs>(args: SelectSubset<T, PesananPembelianUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PesananPembelians and returns the data updated in the database.
     * @param {PesananPembelianUpdateManyAndReturnArgs} args - Arguments to update many PesananPembelians.
     * @example
     * // Update many PesananPembelians
     * const pesananPembelian = await prisma.pesananPembelian.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PesananPembelians and only return the `id`
     * const pesananPembelianWithIdOnly = await prisma.pesananPembelian.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PesananPembelianUpdateManyAndReturnArgs>(args: SelectSubset<T, PesananPembelianUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PesananPembelian.
     * @param {PesananPembelianUpsertArgs} args - Arguments to update or create a PesananPembelian.
     * @example
     * // Update or create a PesananPembelian
     * const pesananPembelian = await prisma.pesananPembelian.upsert({
     *   create: {
     *     // ... data to create a PesananPembelian
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PesananPembelian we want to update
     *   }
     * })
     */
    upsert<T extends PesananPembelianUpsertArgs>(args: SelectSubset<T, PesananPembelianUpsertArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PesananPembelians.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PesananPembelianCountArgs} args - Arguments to filter PesananPembelians to count.
     * @example
     * // Count the number of PesananPembelians
     * const count = await prisma.pesananPembelian.count({
     *   where: {
     *     // ... the filter for the PesananPembelians we want to count
     *   }
     * })
    **/
    count<T extends PesananPembelianCountArgs>(
      args?: Subset<T, PesananPembelianCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PesananPembelianCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PesananPembelian.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PesananPembelianAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PesananPembelianAggregateArgs>(args: Subset<T, PesananPembelianAggregateArgs>): Prisma.PrismaPromise<GetPesananPembelianAggregateType<T>>

    /**
     * Group by PesananPembelian.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PesananPembelianGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PesananPembelianGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PesananPembelianGroupByArgs['orderBy'] }
        : { orderBy?: PesananPembelianGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PesananPembelianGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPesananPembelianGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PesananPembelian model
   */
  readonly fields: PesananPembelianFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PesananPembelian.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PesananPembelianClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    akun<T extends PesananPembelian$akunArgs<ExtArgs> = {}>(args?: Subset<T, PesananPembelian$akunArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    supplier<T extends PesananPembelian$supplierArgs<ExtArgs> = {}>(args?: Subset<T, PesananPembelian$supplierArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    permintaan_pembelian<T extends PesananPembelian$permintaan_pembelianArgs<ExtArgs> = {}>(args?: Subset<T, PesananPembelian$permintaan_pembelianArgs<ExtArgs>>): Prisma__PermintaanPembelianClient<$Result.GetResult<Prisma.$PermintaanPembelianPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    buku_besar<T extends PesananPembelian$buku_besarArgs<ExtArgs> = {}>(args?: Subset<T, PesananPembelian$buku_besarArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    jurnal<T extends PesananPembelian$jurnalArgs<ExtArgs> = {}>(args?: Subset<T, PesananPembelian$jurnalArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    pembayaran<T extends PesananPembelian$pembayaranArgs<ExtArgs> = {}>(args?: Subset<T, PesananPembelian$pembayaranArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    penerimaan_barang<T extends PesananPembelian$penerimaan_barangArgs<ExtArgs> = {}>(args?: Subset<T, PesananPembelian$penerimaan_barangArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    faktur<T extends PesananPembelian$fakturArgs<ExtArgs> = {}>(args?: Subset<T, PesananPembelian$fakturArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PesananPembelian model
   */
  interface PesananPembelianFieldRefs {
    readonly id: FieldRef<"PesananPembelian", 'String'>
    readonly id_akun: FieldRef<"PesananPembelian", 'String'>
    readonly id_supplier: FieldRef<"PesananPembelian", 'String'>
    readonly id_permintaan_pembelian: FieldRef<"PesananPembelian", 'String'>
    readonly invoice: FieldRef<"PesananPembelian", 'String'>
    readonly nama_pesanan: FieldRef<"PesananPembelian", 'String'>
    readonly total: FieldRef<"PesananPembelian", 'Int'>
    readonly tipe_pembayaran: FieldRef<"PesananPembelian", 'TipePembayaran'>
    readonly nominal_pembayaran: FieldRef<"PesananPembelian", 'Int'>
    readonly tanggal_jatuh_tempo: FieldRef<"PesananPembelian", 'DateTime'>
    readonly created_at: FieldRef<"PesananPembelian", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PesananPembelian findUnique
   */
  export type PesananPembelianFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    /**
     * Filter, which PesananPembelian to fetch.
     */
    where: PesananPembelianWhereUniqueInput
  }

  /**
   * PesananPembelian findUniqueOrThrow
   */
  export type PesananPembelianFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    /**
     * Filter, which PesananPembelian to fetch.
     */
    where: PesananPembelianWhereUniqueInput
  }

  /**
   * PesananPembelian findFirst
   */
  export type PesananPembelianFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    /**
     * Filter, which PesananPembelian to fetch.
     */
    where?: PesananPembelianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PesananPembelians to fetch.
     */
    orderBy?: PesananPembelianOrderByWithRelationInput | PesananPembelianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PesananPembelians.
     */
    cursor?: PesananPembelianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PesananPembelians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PesananPembelians.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PesananPembelians.
     */
    distinct?: PesananPembelianScalarFieldEnum | PesananPembelianScalarFieldEnum[]
  }

  /**
   * PesananPembelian findFirstOrThrow
   */
  export type PesananPembelianFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    /**
     * Filter, which PesananPembelian to fetch.
     */
    where?: PesananPembelianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PesananPembelians to fetch.
     */
    orderBy?: PesananPembelianOrderByWithRelationInput | PesananPembelianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PesananPembelians.
     */
    cursor?: PesananPembelianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PesananPembelians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PesananPembelians.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PesananPembelians.
     */
    distinct?: PesananPembelianScalarFieldEnum | PesananPembelianScalarFieldEnum[]
  }

  /**
   * PesananPembelian findMany
   */
  export type PesananPembelianFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    /**
     * Filter, which PesananPembelians to fetch.
     */
    where?: PesananPembelianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PesananPembelians to fetch.
     */
    orderBy?: PesananPembelianOrderByWithRelationInput | PesananPembelianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PesananPembelians.
     */
    cursor?: PesananPembelianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PesananPembelians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PesananPembelians.
     */
    skip?: number
    distinct?: PesananPembelianScalarFieldEnum | PesananPembelianScalarFieldEnum[]
  }

  /**
   * PesananPembelian create
   */
  export type PesananPembelianCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    /**
     * The data needed to create a PesananPembelian.
     */
    data: XOR<PesananPembelianCreateInput, PesananPembelianUncheckedCreateInput>
  }

  /**
   * PesananPembelian createMany
   */
  export type PesananPembelianCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PesananPembelians.
     */
    data: PesananPembelianCreateManyInput | PesananPembelianCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PesananPembelian createManyAndReturn
   */
  export type PesananPembelianCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * The data used to create many PesananPembelians.
     */
    data: PesananPembelianCreateManyInput | PesananPembelianCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PesananPembelian update
   */
  export type PesananPembelianUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    /**
     * The data needed to update a PesananPembelian.
     */
    data: XOR<PesananPembelianUpdateInput, PesananPembelianUncheckedUpdateInput>
    /**
     * Choose, which PesananPembelian to update.
     */
    where: PesananPembelianWhereUniqueInput
  }

  /**
   * PesananPembelian updateMany
   */
  export type PesananPembelianUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PesananPembelians.
     */
    data: XOR<PesananPembelianUpdateManyMutationInput, PesananPembelianUncheckedUpdateManyInput>
    /**
     * Filter which PesananPembelians to update
     */
    where?: PesananPembelianWhereInput
    /**
     * Limit how many PesananPembelians to update.
     */
    limit?: number
  }

  /**
   * PesananPembelian updateManyAndReturn
   */
  export type PesananPembelianUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * The data used to update PesananPembelians.
     */
    data: XOR<PesananPembelianUpdateManyMutationInput, PesananPembelianUncheckedUpdateManyInput>
    /**
     * Filter which PesananPembelians to update
     */
    where?: PesananPembelianWhereInput
    /**
     * Limit how many PesananPembelians to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PesananPembelian upsert
   */
  export type PesananPembelianUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    /**
     * The filter to search for the PesananPembelian to update in case it exists.
     */
    where: PesananPembelianWhereUniqueInput
    /**
     * In case the PesananPembelian found by the `where` argument doesn't exist, create a new PesananPembelian with this data.
     */
    create: XOR<PesananPembelianCreateInput, PesananPembelianUncheckedCreateInput>
    /**
     * In case the PesananPembelian was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PesananPembelianUpdateInput, PesananPembelianUncheckedUpdateInput>
  }

  /**
   * PesananPembelian delete
   */
  export type PesananPembelianDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    /**
     * Filter which PesananPembelian to delete.
     */
    where: PesananPembelianWhereUniqueInput
  }

  /**
   * PesananPembelian deleteMany
   */
  export type PesananPembelianDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PesananPembelians to delete
     */
    where?: PesananPembelianWhereInput
    /**
     * Limit how many PesananPembelians to delete.
     */
    limit?: number
  }

  /**
   * PesananPembelian.akun
   */
  export type PesananPembelian$akunArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    where?: AkunWhereInput
  }

  /**
   * PesananPembelian.supplier
   */
  export type PesananPembelian$supplierArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    where?: SupplierWhereInput
  }

  /**
   * PesananPembelian.permintaan_pembelian
   */
  export type PesananPembelian$permintaan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermintaanPembelian
     */
    select?: PermintaanPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PermintaanPembelian
     */
    omit?: PermintaanPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PermintaanPembelianInclude<ExtArgs> | null
    where?: PermintaanPembelianWhereInput
  }

  /**
   * PesananPembelian.buku_besar
   */
  export type PesananPembelian$buku_besarArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    where?: BukuBesarWhereInput
    orderBy?: BukuBesarOrderByWithRelationInput | BukuBesarOrderByWithRelationInput[]
    cursor?: BukuBesarWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BukuBesarScalarFieldEnum | BukuBesarScalarFieldEnum[]
  }

  /**
   * PesananPembelian.jurnal
   */
  export type PesananPembelian$jurnalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    where?: JurnalWhereInput
    orderBy?: JurnalOrderByWithRelationInput | JurnalOrderByWithRelationInput[]
    cursor?: JurnalWhereUniqueInput
    take?: number
    skip?: number
    distinct?: JurnalScalarFieldEnum | JurnalScalarFieldEnum[]
  }

  /**
   * PesananPembelian.pembayaran
   */
  export type PesananPembelian$pembayaranArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    where?: PembayaranWhereInput
    orderBy?: PembayaranOrderByWithRelationInput | PembayaranOrderByWithRelationInput[]
    cursor?: PembayaranWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PembayaranScalarFieldEnum | PembayaranScalarFieldEnum[]
  }

  /**
   * PesananPembelian.penerimaan_barang
   */
  export type PesananPembelian$penerimaan_barangArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
    where?: PenerimaanBarangWhereInput
    orderBy?: PenerimaanBarangOrderByWithRelationInput | PenerimaanBarangOrderByWithRelationInput[]
    cursor?: PenerimaanBarangWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PenerimaanBarangScalarFieldEnum | PenerimaanBarangScalarFieldEnum[]
  }

  /**
   * PesananPembelian.faktur
   */
  export type PesananPembelian$fakturArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    where?: FakturWhereInput
    orderBy?: FakturOrderByWithRelationInput | FakturOrderByWithRelationInput[]
    cursor?: FakturWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FakturScalarFieldEnum | FakturScalarFieldEnum[]
  }

  /**
   * PesananPembelian without action
   */
  export type PesananPembelianDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
  }


  /**
   * Model PenerimaanBarang
   */

  export type AggregatePenerimaanBarang = {
    _count: PenerimaanBarangCountAggregateOutputType | null
    _avg: PenerimaanBarangAvgAggregateOutputType | null
    _sum: PenerimaanBarangSumAggregateOutputType | null
    _min: PenerimaanBarangMinAggregateOutputType | null
    _max: PenerimaanBarangMaxAggregateOutputType | null
  }

  export type PenerimaanBarangAvgAggregateOutputType = {
    kuantitas: number | null
  }

  export type PenerimaanBarangSumAggregateOutputType = {
    kuantitas: number | null
  }

  export type PenerimaanBarangMinAggregateOutputType = {
    id: string | null
    id_pesanan_pembelian: string | null
    tanggal_penerimaan: Date | null
    invoice_no: string | null
    nama_produk: string | null
    kuantitas: number | null
    status_pembayaran: $Enums.TipePembayaran | null
    created_at: Date | null
  }

  export type PenerimaanBarangMaxAggregateOutputType = {
    id: string | null
    id_pesanan_pembelian: string | null
    tanggal_penerimaan: Date | null
    invoice_no: string | null
    nama_produk: string | null
    kuantitas: number | null
    status_pembayaran: $Enums.TipePembayaran | null
    created_at: Date | null
  }

  export type PenerimaanBarangCountAggregateOutputType = {
    id: number
    id_pesanan_pembelian: number
    tanggal_penerimaan: number
    invoice_no: number
    nama_produk: number
    kuantitas: number
    status_pembayaran: number
    created_at: number
    _all: number
  }


  export type PenerimaanBarangAvgAggregateInputType = {
    kuantitas?: true
  }

  export type PenerimaanBarangSumAggregateInputType = {
    kuantitas?: true
  }

  export type PenerimaanBarangMinAggregateInputType = {
    id?: true
    id_pesanan_pembelian?: true
    tanggal_penerimaan?: true
    invoice_no?: true
    nama_produk?: true
    kuantitas?: true
    status_pembayaran?: true
    created_at?: true
  }

  export type PenerimaanBarangMaxAggregateInputType = {
    id?: true
    id_pesanan_pembelian?: true
    tanggal_penerimaan?: true
    invoice_no?: true
    nama_produk?: true
    kuantitas?: true
    status_pembayaran?: true
    created_at?: true
  }

  export type PenerimaanBarangCountAggregateInputType = {
    id?: true
    id_pesanan_pembelian?: true
    tanggal_penerimaan?: true
    invoice_no?: true
    nama_produk?: true
    kuantitas?: true
    status_pembayaran?: true
    created_at?: true
    _all?: true
  }

  export type PenerimaanBarangAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PenerimaanBarang to aggregate.
     */
    where?: PenerimaanBarangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PenerimaanBarangs to fetch.
     */
    orderBy?: PenerimaanBarangOrderByWithRelationInput | PenerimaanBarangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PenerimaanBarangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PenerimaanBarangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PenerimaanBarangs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PenerimaanBarangs
    **/
    _count?: true | PenerimaanBarangCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PenerimaanBarangAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PenerimaanBarangSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PenerimaanBarangMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PenerimaanBarangMaxAggregateInputType
  }

  export type GetPenerimaanBarangAggregateType<T extends PenerimaanBarangAggregateArgs> = {
        [P in keyof T & keyof AggregatePenerimaanBarang]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePenerimaanBarang[P]>
      : GetScalarType<T[P], AggregatePenerimaanBarang[P]>
  }




  export type PenerimaanBarangGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PenerimaanBarangWhereInput
    orderBy?: PenerimaanBarangOrderByWithAggregationInput | PenerimaanBarangOrderByWithAggregationInput[]
    by: PenerimaanBarangScalarFieldEnum[] | PenerimaanBarangScalarFieldEnum
    having?: PenerimaanBarangScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PenerimaanBarangCountAggregateInputType | true
    _avg?: PenerimaanBarangAvgAggregateInputType
    _sum?: PenerimaanBarangSumAggregateInputType
    _min?: PenerimaanBarangMinAggregateInputType
    _max?: PenerimaanBarangMaxAggregateInputType
  }

  export type PenerimaanBarangGroupByOutputType = {
    id: string
    id_pesanan_pembelian: string | null
    tanggal_penerimaan: Date
    invoice_no: string
    nama_produk: string
    kuantitas: number
    status_pembayaran: $Enums.TipePembayaran
    created_at: Date
    _count: PenerimaanBarangCountAggregateOutputType | null
    _avg: PenerimaanBarangAvgAggregateOutputType | null
    _sum: PenerimaanBarangSumAggregateOutputType | null
    _min: PenerimaanBarangMinAggregateOutputType | null
    _max: PenerimaanBarangMaxAggregateOutputType | null
  }

  type GetPenerimaanBarangGroupByPayload<T extends PenerimaanBarangGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PenerimaanBarangGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PenerimaanBarangGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PenerimaanBarangGroupByOutputType[P]>
            : GetScalarType<T[P], PenerimaanBarangGroupByOutputType[P]>
        }
      >
    >


  export type PenerimaanBarangSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_pesanan_pembelian?: boolean
    tanggal_penerimaan?: boolean
    invoice_no?: boolean
    nama_produk?: boolean
    kuantitas?: boolean
    status_pembayaran?: boolean
    created_at?: boolean
    pesanan_pembelian?: boolean | PenerimaanBarang$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | PenerimaanBarang$fakturArgs<ExtArgs>
    _count?: boolean | PenerimaanBarangCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["penerimaanBarang"]>

  export type PenerimaanBarangSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_pesanan_pembelian?: boolean
    tanggal_penerimaan?: boolean
    invoice_no?: boolean
    nama_produk?: boolean
    kuantitas?: boolean
    status_pembayaran?: boolean
    created_at?: boolean
    pesanan_pembelian?: boolean | PenerimaanBarang$pesanan_pembelianArgs<ExtArgs>
  }, ExtArgs["result"]["penerimaanBarang"]>

  export type PenerimaanBarangSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_pesanan_pembelian?: boolean
    tanggal_penerimaan?: boolean
    invoice_no?: boolean
    nama_produk?: boolean
    kuantitas?: boolean
    status_pembayaran?: boolean
    created_at?: boolean
    pesanan_pembelian?: boolean | PenerimaanBarang$pesanan_pembelianArgs<ExtArgs>
  }, ExtArgs["result"]["penerimaanBarang"]>

  export type PenerimaanBarangSelectScalar = {
    id?: boolean
    id_pesanan_pembelian?: boolean
    tanggal_penerimaan?: boolean
    invoice_no?: boolean
    nama_produk?: boolean
    kuantitas?: boolean
    status_pembayaran?: boolean
    created_at?: boolean
  }

  export type PenerimaanBarangOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "id_pesanan_pembelian" | "tanggal_penerimaan" | "invoice_no" | "nama_produk" | "kuantitas" | "status_pembayaran" | "created_at", ExtArgs["result"]["penerimaanBarang"]>
  export type PenerimaanBarangInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pesanan_pembelian?: boolean | PenerimaanBarang$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | PenerimaanBarang$fakturArgs<ExtArgs>
    _count?: boolean | PenerimaanBarangCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PenerimaanBarangIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pesanan_pembelian?: boolean | PenerimaanBarang$pesanan_pembelianArgs<ExtArgs>
  }
  export type PenerimaanBarangIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pesanan_pembelian?: boolean | PenerimaanBarang$pesanan_pembelianArgs<ExtArgs>
  }

  export type $PenerimaanBarangPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PenerimaanBarang"
    objects: {
      pesanan_pembelian: Prisma.$PesananPembelianPayload<ExtArgs> | null
      faktur: Prisma.$FakturPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      id_pesanan_pembelian: string | null
      tanggal_penerimaan: Date
      invoice_no: string
      nama_produk: string
      kuantitas: number
      status_pembayaran: $Enums.TipePembayaran
      created_at: Date
    }, ExtArgs["result"]["penerimaanBarang"]>
    composites: {}
  }

  type PenerimaanBarangGetPayload<S extends boolean | null | undefined | PenerimaanBarangDefaultArgs> = $Result.GetResult<Prisma.$PenerimaanBarangPayload, S>

  type PenerimaanBarangCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PenerimaanBarangFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PenerimaanBarangCountAggregateInputType | true
    }

  export interface PenerimaanBarangDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PenerimaanBarang'], meta: { name: 'PenerimaanBarang' } }
    /**
     * Find zero or one PenerimaanBarang that matches the filter.
     * @param {PenerimaanBarangFindUniqueArgs} args - Arguments to find a PenerimaanBarang
     * @example
     * // Get one PenerimaanBarang
     * const penerimaanBarang = await prisma.penerimaanBarang.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PenerimaanBarangFindUniqueArgs>(args: SelectSubset<T, PenerimaanBarangFindUniqueArgs<ExtArgs>>): Prisma__PenerimaanBarangClient<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PenerimaanBarang that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PenerimaanBarangFindUniqueOrThrowArgs} args - Arguments to find a PenerimaanBarang
     * @example
     * // Get one PenerimaanBarang
     * const penerimaanBarang = await prisma.penerimaanBarang.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PenerimaanBarangFindUniqueOrThrowArgs>(args: SelectSubset<T, PenerimaanBarangFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PenerimaanBarangClient<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PenerimaanBarang that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PenerimaanBarangFindFirstArgs} args - Arguments to find a PenerimaanBarang
     * @example
     * // Get one PenerimaanBarang
     * const penerimaanBarang = await prisma.penerimaanBarang.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PenerimaanBarangFindFirstArgs>(args?: SelectSubset<T, PenerimaanBarangFindFirstArgs<ExtArgs>>): Prisma__PenerimaanBarangClient<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PenerimaanBarang that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PenerimaanBarangFindFirstOrThrowArgs} args - Arguments to find a PenerimaanBarang
     * @example
     * // Get one PenerimaanBarang
     * const penerimaanBarang = await prisma.penerimaanBarang.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PenerimaanBarangFindFirstOrThrowArgs>(args?: SelectSubset<T, PenerimaanBarangFindFirstOrThrowArgs<ExtArgs>>): Prisma__PenerimaanBarangClient<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PenerimaanBarangs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PenerimaanBarangFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PenerimaanBarangs
     * const penerimaanBarangs = await prisma.penerimaanBarang.findMany()
     * 
     * // Get first 10 PenerimaanBarangs
     * const penerimaanBarangs = await prisma.penerimaanBarang.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const penerimaanBarangWithIdOnly = await prisma.penerimaanBarang.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PenerimaanBarangFindManyArgs>(args?: SelectSubset<T, PenerimaanBarangFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PenerimaanBarang.
     * @param {PenerimaanBarangCreateArgs} args - Arguments to create a PenerimaanBarang.
     * @example
     * // Create one PenerimaanBarang
     * const PenerimaanBarang = await prisma.penerimaanBarang.create({
     *   data: {
     *     // ... data to create a PenerimaanBarang
     *   }
     * })
     * 
     */
    create<T extends PenerimaanBarangCreateArgs>(args: SelectSubset<T, PenerimaanBarangCreateArgs<ExtArgs>>): Prisma__PenerimaanBarangClient<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PenerimaanBarangs.
     * @param {PenerimaanBarangCreateManyArgs} args - Arguments to create many PenerimaanBarangs.
     * @example
     * // Create many PenerimaanBarangs
     * const penerimaanBarang = await prisma.penerimaanBarang.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PenerimaanBarangCreateManyArgs>(args?: SelectSubset<T, PenerimaanBarangCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PenerimaanBarangs and returns the data saved in the database.
     * @param {PenerimaanBarangCreateManyAndReturnArgs} args - Arguments to create many PenerimaanBarangs.
     * @example
     * // Create many PenerimaanBarangs
     * const penerimaanBarang = await prisma.penerimaanBarang.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PenerimaanBarangs and only return the `id`
     * const penerimaanBarangWithIdOnly = await prisma.penerimaanBarang.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PenerimaanBarangCreateManyAndReturnArgs>(args?: SelectSubset<T, PenerimaanBarangCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PenerimaanBarang.
     * @param {PenerimaanBarangDeleteArgs} args - Arguments to delete one PenerimaanBarang.
     * @example
     * // Delete one PenerimaanBarang
     * const PenerimaanBarang = await prisma.penerimaanBarang.delete({
     *   where: {
     *     // ... filter to delete one PenerimaanBarang
     *   }
     * })
     * 
     */
    delete<T extends PenerimaanBarangDeleteArgs>(args: SelectSubset<T, PenerimaanBarangDeleteArgs<ExtArgs>>): Prisma__PenerimaanBarangClient<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PenerimaanBarang.
     * @param {PenerimaanBarangUpdateArgs} args - Arguments to update one PenerimaanBarang.
     * @example
     * // Update one PenerimaanBarang
     * const penerimaanBarang = await prisma.penerimaanBarang.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PenerimaanBarangUpdateArgs>(args: SelectSubset<T, PenerimaanBarangUpdateArgs<ExtArgs>>): Prisma__PenerimaanBarangClient<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PenerimaanBarangs.
     * @param {PenerimaanBarangDeleteManyArgs} args - Arguments to filter PenerimaanBarangs to delete.
     * @example
     * // Delete a few PenerimaanBarangs
     * const { count } = await prisma.penerimaanBarang.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PenerimaanBarangDeleteManyArgs>(args?: SelectSubset<T, PenerimaanBarangDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PenerimaanBarangs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PenerimaanBarangUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PenerimaanBarangs
     * const penerimaanBarang = await prisma.penerimaanBarang.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PenerimaanBarangUpdateManyArgs>(args: SelectSubset<T, PenerimaanBarangUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PenerimaanBarangs and returns the data updated in the database.
     * @param {PenerimaanBarangUpdateManyAndReturnArgs} args - Arguments to update many PenerimaanBarangs.
     * @example
     * // Update many PenerimaanBarangs
     * const penerimaanBarang = await prisma.penerimaanBarang.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PenerimaanBarangs and only return the `id`
     * const penerimaanBarangWithIdOnly = await prisma.penerimaanBarang.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PenerimaanBarangUpdateManyAndReturnArgs>(args: SelectSubset<T, PenerimaanBarangUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PenerimaanBarang.
     * @param {PenerimaanBarangUpsertArgs} args - Arguments to update or create a PenerimaanBarang.
     * @example
     * // Update or create a PenerimaanBarang
     * const penerimaanBarang = await prisma.penerimaanBarang.upsert({
     *   create: {
     *     // ... data to create a PenerimaanBarang
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PenerimaanBarang we want to update
     *   }
     * })
     */
    upsert<T extends PenerimaanBarangUpsertArgs>(args: SelectSubset<T, PenerimaanBarangUpsertArgs<ExtArgs>>): Prisma__PenerimaanBarangClient<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PenerimaanBarangs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PenerimaanBarangCountArgs} args - Arguments to filter PenerimaanBarangs to count.
     * @example
     * // Count the number of PenerimaanBarangs
     * const count = await prisma.penerimaanBarang.count({
     *   where: {
     *     // ... the filter for the PenerimaanBarangs we want to count
     *   }
     * })
    **/
    count<T extends PenerimaanBarangCountArgs>(
      args?: Subset<T, PenerimaanBarangCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PenerimaanBarangCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PenerimaanBarang.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PenerimaanBarangAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PenerimaanBarangAggregateArgs>(args: Subset<T, PenerimaanBarangAggregateArgs>): Prisma.PrismaPromise<GetPenerimaanBarangAggregateType<T>>

    /**
     * Group by PenerimaanBarang.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PenerimaanBarangGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PenerimaanBarangGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PenerimaanBarangGroupByArgs['orderBy'] }
        : { orderBy?: PenerimaanBarangGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PenerimaanBarangGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPenerimaanBarangGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PenerimaanBarang model
   */
  readonly fields: PenerimaanBarangFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PenerimaanBarang.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PenerimaanBarangClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    pesanan_pembelian<T extends PenerimaanBarang$pesanan_pembelianArgs<ExtArgs> = {}>(args?: Subset<T, PenerimaanBarang$pesanan_pembelianArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    faktur<T extends PenerimaanBarang$fakturArgs<ExtArgs> = {}>(args?: Subset<T, PenerimaanBarang$fakturArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PenerimaanBarang model
   */
  interface PenerimaanBarangFieldRefs {
    readonly id: FieldRef<"PenerimaanBarang", 'String'>
    readonly id_pesanan_pembelian: FieldRef<"PenerimaanBarang", 'String'>
    readonly tanggal_penerimaan: FieldRef<"PenerimaanBarang", 'DateTime'>
    readonly invoice_no: FieldRef<"PenerimaanBarang", 'String'>
    readonly nama_produk: FieldRef<"PenerimaanBarang", 'String'>
    readonly kuantitas: FieldRef<"PenerimaanBarang", 'Int'>
    readonly status_pembayaran: FieldRef<"PenerimaanBarang", 'TipePembayaran'>
    readonly created_at: FieldRef<"PenerimaanBarang", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PenerimaanBarang findUnique
   */
  export type PenerimaanBarangFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
    /**
     * Filter, which PenerimaanBarang to fetch.
     */
    where: PenerimaanBarangWhereUniqueInput
  }

  /**
   * PenerimaanBarang findUniqueOrThrow
   */
  export type PenerimaanBarangFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
    /**
     * Filter, which PenerimaanBarang to fetch.
     */
    where: PenerimaanBarangWhereUniqueInput
  }

  /**
   * PenerimaanBarang findFirst
   */
  export type PenerimaanBarangFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
    /**
     * Filter, which PenerimaanBarang to fetch.
     */
    where?: PenerimaanBarangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PenerimaanBarangs to fetch.
     */
    orderBy?: PenerimaanBarangOrderByWithRelationInput | PenerimaanBarangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PenerimaanBarangs.
     */
    cursor?: PenerimaanBarangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PenerimaanBarangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PenerimaanBarangs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PenerimaanBarangs.
     */
    distinct?: PenerimaanBarangScalarFieldEnum | PenerimaanBarangScalarFieldEnum[]
  }

  /**
   * PenerimaanBarang findFirstOrThrow
   */
  export type PenerimaanBarangFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
    /**
     * Filter, which PenerimaanBarang to fetch.
     */
    where?: PenerimaanBarangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PenerimaanBarangs to fetch.
     */
    orderBy?: PenerimaanBarangOrderByWithRelationInput | PenerimaanBarangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PenerimaanBarangs.
     */
    cursor?: PenerimaanBarangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PenerimaanBarangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PenerimaanBarangs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PenerimaanBarangs.
     */
    distinct?: PenerimaanBarangScalarFieldEnum | PenerimaanBarangScalarFieldEnum[]
  }

  /**
   * PenerimaanBarang findMany
   */
  export type PenerimaanBarangFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
    /**
     * Filter, which PenerimaanBarangs to fetch.
     */
    where?: PenerimaanBarangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PenerimaanBarangs to fetch.
     */
    orderBy?: PenerimaanBarangOrderByWithRelationInput | PenerimaanBarangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PenerimaanBarangs.
     */
    cursor?: PenerimaanBarangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PenerimaanBarangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PenerimaanBarangs.
     */
    skip?: number
    distinct?: PenerimaanBarangScalarFieldEnum | PenerimaanBarangScalarFieldEnum[]
  }

  /**
   * PenerimaanBarang create
   */
  export type PenerimaanBarangCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
    /**
     * The data needed to create a PenerimaanBarang.
     */
    data: XOR<PenerimaanBarangCreateInput, PenerimaanBarangUncheckedCreateInput>
  }

  /**
   * PenerimaanBarang createMany
   */
  export type PenerimaanBarangCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PenerimaanBarangs.
     */
    data: PenerimaanBarangCreateManyInput | PenerimaanBarangCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PenerimaanBarang createManyAndReturn
   */
  export type PenerimaanBarangCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * The data used to create many PenerimaanBarangs.
     */
    data: PenerimaanBarangCreateManyInput | PenerimaanBarangCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PenerimaanBarang update
   */
  export type PenerimaanBarangUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
    /**
     * The data needed to update a PenerimaanBarang.
     */
    data: XOR<PenerimaanBarangUpdateInput, PenerimaanBarangUncheckedUpdateInput>
    /**
     * Choose, which PenerimaanBarang to update.
     */
    where: PenerimaanBarangWhereUniqueInput
  }

  /**
   * PenerimaanBarang updateMany
   */
  export type PenerimaanBarangUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PenerimaanBarangs.
     */
    data: XOR<PenerimaanBarangUpdateManyMutationInput, PenerimaanBarangUncheckedUpdateManyInput>
    /**
     * Filter which PenerimaanBarangs to update
     */
    where?: PenerimaanBarangWhereInput
    /**
     * Limit how many PenerimaanBarangs to update.
     */
    limit?: number
  }

  /**
   * PenerimaanBarang updateManyAndReturn
   */
  export type PenerimaanBarangUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * The data used to update PenerimaanBarangs.
     */
    data: XOR<PenerimaanBarangUpdateManyMutationInput, PenerimaanBarangUncheckedUpdateManyInput>
    /**
     * Filter which PenerimaanBarangs to update
     */
    where?: PenerimaanBarangWhereInput
    /**
     * Limit how many PenerimaanBarangs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PenerimaanBarang upsert
   */
  export type PenerimaanBarangUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
    /**
     * The filter to search for the PenerimaanBarang to update in case it exists.
     */
    where: PenerimaanBarangWhereUniqueInput
    /**
     * In case the PenerimaanBarang found by the `where` argument doesn't exist, create a new PenerimaanBarang with this data.
     */
    create: XOR<PenerimaanBarangCreateInput, PenerimaanBarangUncheckedCreateInput>
    /**
     * In case the PenerimaanBarang was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PenerimaanBarangUpdateInput, PenerimaanBarangUncheckedUpdateInput>
  }

  /**
   * PenerimaanBarang delete
   */
  export type PenerimaanBarangDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
    /**
     * Filter which PenerimaanBarang to delete.
     */
    where: PenerimaanBarangWhereUniqueInput
  }

  /**
   * PenerimaanBarang deleteMany
   */
  export type PenerimaanBarangDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PenerimaanBarangs to delete
     */
    where?: PenerimaanBarangWhereInput
    /**
     * Limit how many PenerimaanBarangs to delete.
     */
    limit?: number
  }

  /**
   * PenerimaanBarang.pesanan_pembelian
   */
  export type PenerimaanBarang$pesanan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    where?: PesananPembelianWhereInput
  }

  /**
   * PenerimaanBarang.faktur
   */
  export type PenerimaanBarang$fakturArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    where?: FakturWhereInput
    orderBy?: FakturOrderByWithRelationInput | FakturOrderByWithRelationInput[]
    cursor?: FakturWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FakturScalarFieldEnum | FakturScalarFieldEnum[]
  }

  /**
   * PenerimaanBarang without action
   */
  export type PenerimaanBarangDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
  }


  /**
   * Model Faktur
   */

  export type AggregateFaktur = {
    _count: FakturCountAggregateOutputType | null
    _avg: FakturAvgAggregateOutputType | null
    _sum: FakturSumAggregateOutputType | null
    _min: FakturMinAggregateOutputType | null
    _max: FakturMaxAggregateOutputType | null
  }

  export type FakturAvgAggregateOutputType = {
    total_tagihan: number | null
  }

  export type FakturSumAggregateOutputType = {
    total_tagihan: number | null
  }

  export type FakturMinAggregateOutputType = {
    id: string | null
    nomor_faktur: string | null
    id_pesanan_pembelian: string | null
    id_penerimaan_barang: string | null
    id_supplier: string | null
    total_tagihan: number | null
    status_faktur: $Enums.StatusFaktur | null
    created_at: Date | null
  }

  export type FakturMaxAggregateOutputType = {
    id: string | null
    nomor_faktur: string | null
    id_pesanan_pembelian: string | null
    id_penerimaan_barang: string | null
    id_supplier: string | null
    total_tagihan: number | null
    status_faktur: $Enums.StatusFaktur | null
    created_at: Date | null
  }

  export type FakturCountAggregateOutputType = {
    id: number
    nomor_faktur: number
    id_pesanan_pembelian: number
    id_penerimaan_barang: number
    id_supplier: number
    total_tagihan: number
    status_faktur: number
    created_at: number
    _all: number
  }


  export type FakturAvgAggregateInputType = {
    total_tagihan?: true
  }

  export type FakturSumAggregateInputType = {
    total_tagihan?: true
  }

  export type FakturMinAggregateInputType = {
    id?: true
    nomor_faktur?: true
    id_pesanan_pembelian?: true
    id_penerimaan_barang?: true
    id_supplier?: true
    total_tagihan?: true
    status_faktur?: true
    created_at?: true
  }

  export type FakturMaxAggregateInputType = {
    id?: true
    nomor_faktur?: true
    id_pesanan_pembelian?: true
    id_penerimaan_barang?: true
    id_supplier?: true
    total_tagihan?: true
    status_faktur?: true
    created_at?: true
  }

  export type FakturCountAggregateInputType = {
    id?: true
    nomor_faktur?: true
    id_pesanan_pembelian?: true
    id_penerimaan_barang?: true
    id_supplier?: true
    total_tagihan?: true
    status_faktur?: true
    created_at?: true
    _all?: true
  }

  export type FakturAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Faktur to aggregate.
     */
    where?: FakturWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fakturs to fetch.
     */
    orderBy?: FakturOrderByWithRelationInput | FakturOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FakturWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fakturs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fakturs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Fakturs
    **/
    _count?: true | FakturCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FakturAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FakturSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FakturMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FakturMaxAggregateInputType
  }

  export type GetFakturAggregateType<T extends FakturAggregateArgs> = {
        [P in keyof T & keyof AggregateFaktur]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFaktur[P]>
      : GetScalarType<T[P], AggregateFaktur[P]>
  }




  export type FakturGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FakturWhereInput
    orderBy?: FakturOrderByWithAggregationInput | FakturOrderByWithAggregationInput[]
    by: FakturScalarFieldEnum[] | FakturScalarFieldEnum
    having?: FakturScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FakturCountAggregateInputType | true
    _avg?: FakturAvgAggregateInputType
    _sum?: FakturSumAggregateInputType
    _min?: FakturMinAggregateInputType
    _max?: FakturMaxAggregateInputType
  }

  export type FakturGroupByOutputType = {
    id: string
    nomor_faktur: string
    id_pesanan_pembelian: string | null
    id_penerimaan_barang: string | null
    id_supplier: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at: Date
    _count: FakturCountAggregateOutputType | null
    _avg: FakturAvgAggregateOutputType | null
    _sum: FakturSumAggregateOutputType | null
    _min: FakturMinAggregateOutputType | null
    _max: FakturMaxAggregateOutputType | null
  }

  type GetFakturGroupByPayload<T extends FakturGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FakturGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FakturGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FakturGroupByOutputType[P]>
            : GetScalarType<T[P], FakturGroupByOutputType[P]>
        }
      >
    >


  export type FakturSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nomor_faktur?: boolean
    id_pesanan_pembelian?: boolean
    id_penerimaan_barang?: boolean
    id_supplier?: boolean
    total_tagihan?: boolean
    status_faktur?: boolean
    created_at?: boolean
    pesanan_pembelian?: boolean | Faktur$pesanan_pembelianArgs<ExtArgs>
    penerimaan_barang?: boolean | Faktur$penerimaan_barangArgs<ExtArgs>
    supplier?: boolean | Faktur$supplierArgs<ExtArgs>
    pembayaran?: boolean | Faktur$pembayaranArgs<ExtArgs>
    jurnal?: boolean | Faktur$jurnalArgs<ExtArgs>
    buku_besar?: boolean | Faktur$buku_besarArgs<ExtArgs>
    _count?: boolean | FakturCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["faktur"]>

  export type FakturSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nomor_faktur?: boolean
    id_pesanan_pembelian?: boolean
    id_penerimaan_barang?: boolean
    id_supplier?: boolean
    total_tagihan?: boolean
    status_faktur?: boolean
    created_at?: boolean
    pesanan_pembelian?: boolean | Faktur$pesanan_pembelianArgs<ExtArgs>
    penerimaan_barang?: boolean | Faktur$penerimaan_barangArgs<ExtArgs>
    supplier?: boolean | Faktur$supplierArgs<ExtArgs>
  }, ExtArgs["result"]["faktur"]>

  export type FakturSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nomor_faktur?: boolean
    id_pesanan_pembelian?: boolean
    id_penerimaan_barang?: boolean
    id_supplier?: boolean
    total_tagihan?: boolean
    status_faktur?: boolean
    created_at?: boolean
    pesanan_pembelian?: boolean | Faktur$pesanan_pembelianArgs<ExtArgs>
    penerimaan_barang?: boolean | Faktur$penerimaan_barangArgs<ExtArgs>
    supplier?: boolean | Faktur$supplierArgs<ExtArgs>
  }, ExtArgs["result"]["faktur"]>

  export type FakturSelectScalar = {
    id?: boolean
    nomor_faktur?: boolean
    id_pesanan_pembelian?: boolean
    id_penerimaan_barang?: boolean
    id_supplier?: boolean
    total_tagihan?: boolean
    status_faktur?: boolean
    created_at?: boolean
  }

  export type FakturOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nomor_faktur" | "id_pesanan_pembelian" | "id_penerimaan_barang" | "id_supplier" | "total_tagihan" | "status_faktur" | "created_at", ExtArgs["result"]["faktur"]>
  export type FakturInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pesanan_pembelian?: boolean | Faktur$pesanan_pembelianArgs<ExtArgs>
    penerimaan_barang?: boolean | Faktur$penerimaan_barangArgs<ExtArgs>
    supplier?: boolean | Faktur$supplierArgs<ExtArgs>
    pembayaran?: boolean | Faktur$pembayaranArgs<ExtArgs>
    jurnal?: boolean | Faktur$jurnalArgs<ExtArgs>
    buku_besar?: boolean | Faktur$buku_besarArgs<ExtArgs>
    _count?: boolean | FakturCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FakturIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pesanan_pembelian?: boolean | Faktur$pesanan_pembelianArgs<ExtArgs>
    penerimaan_barang?: boolean | Faktur$penerimaan_barangArgs<ExtArgs>
    supplier?: boolean | Faktur$supplierArgs<ExtArgs>
  }
  export type FakturIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pesanan_pembelian?: boolean | Faktur$pesanan_pembelianArgs<ExtArgs>
    penerimaan_barang?: boolean | Faktur$penerimaan_barangArgs<ExtArgs>
    supplier?: boolean | Faktur$supplierArgs<ExtArgs>
  }

  export type $FakturPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Faktur"
    objects: {
      pesanan_pembelian: Prisma.$PesananPembelianPayload<ExtArgs> | null
      penerimaan_barang: Prisma.$PenerimaanBarangPayload<ExtArgs> | null
      supplier: Prisma.$SupplierPayload<ExtArgs> | null
      pembayaran: Prisma.$PembayaranPayload<ExtArgs>[]
      jurnal: Prisma.$JurnalPayload<ExtArgs>[]
      buku_besar: Prisma.$BukuBesarPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nomor_faktur: string
      id_pesanan_pembelian: string | null
      id_penerimaan_barang: string | null
      id_supplier: string | null
      total_tagihan: number
      status_faktur: $Enums.StatusFaktur
      created_at: Date
    }, ExtArgs["result"]["faktur"]>
    composites: {}
  }

  type FakturGetPayload<S extends boolean | null | undefined | FakturDefaultArgs> = $Result.GetResult<Prisma.$FakturPayload, S>

  type FakturCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FakturFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FakturCountAggregateInputType | true
    }

  export interface FakturDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Faktur'], meta: { name: 'Faktur' } }
    /**
     * Find zero or one Faktur that matches the filter.
     * @param {FakturFindUniqueArgs} args - Arguments to find a Faktur
     * @example
     * // Get one Faktur
     * const faktur = await prisma.faktur.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FakturFindUniqueArgs>(args: SelectSubset<T, FakturFindUniqueArgs<ExtArgs>>): Prisma__FakturClient<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Faktur that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FakturFindUniqueOrThrowArgs} args - Arguments to find a Faktur
     * @example
     * // Get one Faktur
     * const faktur = await prisma.faktur.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FakturFindUniqueOrThrowArgs>(args: SelectSubset<T, FakturFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FakturClient<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Faktur that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakturFindFirstArgs} args - Arguments to find a Faktur
     * @example
     * // Get one Faktur
     * const faktur = await prisma.faktur.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FakturFindFirstArgs>(args?: SelectSubset<T, FakturFindFirstArgs<ExtArgs>>): Prisma__FakturClient<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Faktur that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakturFindFirstOrThrowArgs} args - Arguments to find a Faktur
     * @example
     * // Get one Faktur
     * const faktur = await prisma.faktur.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FakturFindFirstOrThrowArgs>(args?: SelectSubset<T, FakturFindFirstOrThrowArgs<ExtArgs>>): Prisma__FakturClient<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Fakturs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakturFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Fakturs
     * const fakturs = await prisma.faktur.findMany()
     * 
     * // Get first 10 Fakturs
     * const fakturs = await prisma.faktur.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fakturWithIdOnly = await prisma.faktur.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FakturFindManyArgs>(args?: SelectSubset<T, FakturFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Faktur.
     * @param {FakturCreateArgs} args - Arguments to create a Faktur.
     * @example
     * // Create one Faktur
     * const Faktur = await prisma.faktur.create({
     *   data: {
     *     // ... data to create a Faktur
     *   }
     * })
     * 
     */
    create<T extends FakturCreateArgs>(args: SelectSubset<T, FakturCreateArgs<ExtArgs>>): Prisma__FakturClient<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Fakturs.
     * @param {FakturCreateManyArgs} args - Arguments to create many Fakturs.
     * @example
     * // Create many Fakturs
     * const faktur = await prisma.faktur.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FakturCreateManyArgs>(args?: SelectSubset<T, FakturCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Fakturs and returns the data saved in the database.
     * @param {FakturCreateManyAndReturnArgs} args - Arguments to create many Fakturs.
     * @example
     * // Create many Fakturs
     * const faktur = await prisma.faktur.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Fakturs and only return the `id`
     * const fakturWithIdOnly = await prisma.faktur.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FakturCreateManyAndReturnArgs>(args?: SelectSubset<T, FakturCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Faktur.
     * @param {FakturDeleteArgs} args - Arguments to delete one Faktur.
     * @example
     * // Delete one Faktur
     * const Faktur = await prisma.faktur.delete({
     *   where: {
     *     // ... filter to delete one Faktur
     *   }
     * })
     * 
     */
    delete<T extends FakturDeleteArgs>(args: SelectSubset<T, FakturDeleteArgs<ExtArgs>>): Prisma__FakturClient<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Faktur.
     * @param {FakturUpdateArgs} args - Arguments to update one Faktur.
     * @example
     * // Update one Faktur
     * const faktur = await prisma.faktur.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FakturUpdateArgs>(args: SelectSubset<T, FakturUpdateArgs<ExtArgs>>): Prisma__FakturClient<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Fakturs.
     * @param {FakturDeleteManyArgs} args - Arguments to filter Fakturs to delete.
     * @example
     * // Delete a few Fakturs
     * const { count } = await prisma.faktur.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FakturDeleteManyArgs>(args?: SelectSubset<T, FakturDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fakturs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakturUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Fakturs
     * const faktur = await prisma.faktur.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FakturUpdateManyArgs>(args: SelectSubset<T, FakturUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fakturs and returns the data updated in the database.
     * @param {FakturUpdateManyAndReturnArgs} args - Arguments to update many Fakturs.
     * @example
     * // Update many Fakturs
     * const faktur = await prisma.faktur.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Fakturs and only return the `id`
     * const fakturWithIdOnly = await prisma.faktur.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FakturUpdateManyAndReturnArgs>(args: SelectSubset<T, FakturUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Faktur.
     * @param {FakturUpsertArgs} args - Arguments to update or create a Faktur.
     * @example
     * // Update or create a Faktur
     * const faktur = await prisma.faktur.upsert({
     *   create: {
     *     // ... data to create a Faktur
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Faktur we want to update
     *   }
     * })
     */
    upsert<T extends FakturUpsertArgs>(args: SelectSubset<T, FakturUpsertArgs<ExtArgs>>): Prisma__FakturClient<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Fakturs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakturCountArgs} args - Arguments to filter Fakturs to count.
     * @example
     * // Count the number of Fakturs
     * const count = await prisma.faktur.count({
     *   where: {
     *     // ... the filter for the Fakturs we want to count
     *   }
     * })
    **/
    count<T extends FakturCountArgs>(
      args?: Subset<T, FakturCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FakturCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Faktur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakturAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FakturAggregateArgs>(args: Subset<T, FakturAggregateArgs>): Prisma.PrismaPromise<GetFakturAggregateType<T>>

    /**
     * Group by Faktur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakturGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FakturGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FakturGroupByArgs['orderBy'] }
        : { orderBy?: FakturGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FakturGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFakturGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Faktur model
   */
  readonly fields: FakturFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Faktur.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FakturClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    pesanan_pembelian<T extends Faktur$pesanan_pembelianArgs<ExtArgs> = {}>(args?: Subset<T, Faktur$pesanan_pembelianArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    penerimaan_barang<T extends Faktur$penerimaan_barangArgs<ExtArgs> = {}>(args?: Subset<T, Faktur$penerimaan_barangArgs<ExtArgs>>): Prisma__PenerimaanBarangClient<$Result.GetResult<Prisma.$PenerimaanBarangPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    supplier<T extends Faktur$supplierArgs<ExtArgs> = {}>(args?: Subset<T, Faktur$supplierArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    pembayaran<T extends Faktur$pembayaranArgs<ExtArgs> = {}>(args?: Subset<T, Faktur$pembayaranArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    jurnal<T extends Faktur$jurnalArgs<ExtArgs> = {}>(args?: Subset<T, Faktur$jurnalArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JurnalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    buku_besar<T extends Faktur$buku_besarArgs<ExtArgs> = {}>(args?: Subset<T, Faktur$buku_besarArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BukuBesarPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Faktur model
   */
  interface FakturFieldRefs {
    readonly id: FieldRef<"Faktur", 'String'>
    readonly nomor_faktur: FieldRef<"Faktur", 'String'>
    readonly id_pesanan_pembelian: FieldRef<"Faktur", 'String'>
    readonly id_penerimaan_barang: FieldRef<"Faktur", 'String'>
    readonly id_supplier: FieldRef<"Faktur", 'String'>
    readonly total_tagihan: FieldRef<"Faktur", 'Float'>
    readonly status_faktur: FieldRef<"Faktur", 'StatusFaktur'>
    readonly created_at: FieldRef<"Faktur", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Faktur findUnique
   */
  export type FakturFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    /**
     * Filter, which Faktur to fetch.
     */
    where: FakturWhereUniqueInput
  }

  /**
   * Faktur findUniqueOrThrow
   */
  export type FakturFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    /**
     * Filter, which Faktur to fetch.
     */
    where: FakturWhereUniqueInput
  }

  /**
   * Faktur findFirst
   */
  export type FakturFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    /**
     * Filter, which Faktur to fetch.
     */
    where?: FakturWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fakturs to fetch.
     */
    orderBy?: FakturOrderByWithRelationInput | FakturOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fakturs.
     */
    cursor?: FakturWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fakturs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fakturs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fakturs.
     */
    distinct?: FakturScalarFieldEnum | FakturScalarFieldEnum[]
  }

  /**
   * Faktur findFirstOrThrow
   */
  export type FakturFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    /**
     * Filter, which Faktur to fetch.
     */
    where?: FakturWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fakturs to fetch.
     */
    orderBy?: FakturOrderByWithRelationInput | FakturOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fakturs.
     */
    cursor?: FakturWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fakturs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fakturs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fakturs.
     */
    distinct?: FakturScalarFieldEnum | FakturScalarFieldEnum[]
  }

  /**
   * Faktur findMany
   */
  export type FakturFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    /**
     * Filter, which Fakturs to fetch.
     */
    where?: FakturWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fakturs to fetch.
     */
    orderBy?: FakturOrderByWithRelationInput | FakturOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Fakturs.
     */
    cursor?: FakturWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fakturs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fakturs.
     */
    skip?: number
    distinct?: FakturScalarFieldEnum | FakturScalarFieldEnum[]
  }

  /**
   * Faktur create
   */
  export type FakturCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    /**
     * The data needed to create a Faktur.
     */
    data: XOR<FakturCreateInput, FakturUncheckedCreateInput>
  }

  /**
   * Faktur createMany
   */
  export type FakturCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Fakturs.
     */
    data: FakturCreateManyInput | FakturCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Faktur createManyAndReturn
   */
  export type FakturCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * The data used to create many Fakturs.
     */
    data: FakturCreateManyInput | FakturCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Faktur update
   */
  export type FakturUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    /**
     * The data needed to update a Faktur.
     */
    data: XOR<FakturUpdateInput, FakturUncheckedUpdateInput>
    /**
     * Choose, which Faktur to update.
     */
    where: FakturWhereUniqueInput
  }

  /**
   * Faktur updateMany
   */
  export type FakturUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Fakturs.
     */
    data: XOR<FakturUpdateManyMutationInput, FakturUncheckedUpdateManyInput>
    /**
     * Filter which Fakturs to update
     */
    where?: FakturWhereInput
    /**
     * Limit how many Fakturs to update.
     */
    limit?: number
  }

  /**
   * Faktur updateManyAndReturn
   */
  export type FakturUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * The data used to update Fakturs.
     */
    data: XOR<FakturUpdateManyMutationInput, FakturUncheckedUpdateManyInput>
    /**
     * Filter which Fakturs to update
     */
    where?: FakturWhereInput
    /**
     * Limit how many Fakturs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Faktur upsert
   */
  export type FakturUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    /**
     * The filter to search for the Faktur to update in case it exists.
     */
    where: FakturWhereUniqueInput
    /**
     * In case the Faktur found by the `where` argument doesn't exist, create a new Faktur with this data.
     */
    create: XOR<FakturCreateInput, FakturUncheckedCreateInput>
    /**
     * In case the Faktur was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FakturUpdateInput, FakturUncheckedUpdateInput>
  }

  /**
   * Faktur delete
   */
  export type FakturDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    /**
     * Filter which Faktur to delete.
     */
    where: FakturWhereUniqueInput
  }

  /**
   * Faktur deleteMany
   */
  export type FakturDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fakturs to delete
     */
    where?: FakturWhereInput
    /**
     * Limit how many Fakturs to delete.
     */
    limit?: number
  }

  /**
   * Faktur.pesanan_pembelian
   */
  export type Faktur$pesanan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    where?: PesananPembelianWhereInput
  }

  /**
   * Faktur.penerimaan_barang
   */
  export type Faktur$penerimaan_barangArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PenerimaanBarang
     */
    select?: PenerimaanBarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PenerimaanBarang
     */
    omit?: PenerimaanBarangOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PenerimaanBarangInclude<ExtArgs> | null
    where?: PenerimaanBarangWhereInput
  }

  /**
   * Faktur.supplier
   */
  export type Faktur$supplierArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    where?: SupplierWhereInput
  }

  /**
   * Faktur.pembayaran
   */
  export type Faktur$pembayaranArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    where?: PembayaranWhereInput
    orderBy?: PembayaranOrderByWithRelationInput | PembayaranOrderByWithRelationInput[]
    cursor?: PembayaranWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PembayaranScalarFieldEnum | PembayaranScalarFieldEnum[]
  }

  /**
   * Faktur.jurnal
   */
  export type Faktur$jurnalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Jurnal
     */
    select?: JurnalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Jurnal
     */
    omit?: JurnalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JurnalInclude<ExtArgs> | null
    where?: JurnalWhereInput
    orderBy?: JurnalOrderByWithRelationInput | JurnalOrderByWithRelationInput[]
    cursor?: JurnalWhereUniqueInput
    take?: number
    skip?: number
    distinct?: JurnalScalarFieldEnum | JurnalScalarFieldEnum[]
  }

  /**
   * Faktur.buku_besar
   */
  export type Faktur$buku_besarArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BukuBesar
     */
    select?: BukuBesarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BukuBesar
     */
    omit?: BukuBesarOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BukuBesarInclude<ExtArgs> | null
    where?: BukuBesarWhereInput
    orderBy?: BukuBesarOrderByWithRelationInput | BukuBesarOrderByWithRelationInput[]
    cursor?: BukuBesarWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BukuBesarScalarFieldEnum | BukuBesarScalarFieldEnum[]
  }

  /**
   * Faktur without action
   */
  export type FakturDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
  }


  /**
   * Model Pembayaran
   */

  export type AggregatePembayaran = {
    _count: PembayaranCountAggregateOutputType | null
    _avg: PembayaranAvgAggregateOutputType | null
    _sum: PembayaranSumAggregateOutputType | null
    _min: PembayaranMinAggregateOutputType | null
    _max: PembayaranMaxAggregateOutputType | null
  }

  export type PembayaranAvgAggregateOutputType = {
    nominal_pembayaran_hutang: number | null
  }

  export type PembayaranSumAggregateOutputType = {
    nominal_pembayaran_hutang: number | null
  }

  export type PembayaranMinAggregateOutputType = {
    id: string | null
    id_pesanan_pembelian: string | null
    id_faktur: string | null
    id_supplier: string | null
    invoice_pembayaran_hutang: string | null
    nama_pembayaran_hutang: string | null
    nominal_pembayaran_hutang: number | null
    created_at: Date | null
  }

  export type PembayaranMaxAggregateOutputType = {
    id: string | null
    id_pesanan_pembelian: string | null
    id_faktur: string | null
    id_supplier: string | null
    invoice_pembayaran_hutang: string | null
    nama_pembayaran_hutang: string | null
    nominal_pembayaran_hutang: number | null
    created_at: Date | null
  }

  export type PembayaranCountAggregateOutputType = {
    id: number
    id_pesanan_pembelian: number
    id_faktur: number
    id_supplier: number
    invoice_pembayaran_hutang: number
    nama_pembayaran_hutang: number
    nominal_pembayaran_hutang: number
    created_at: number
    _all: number
  }


  export type PembayaranAvgAggregateInputType = {
    nominal_pembayaran_hutang?: true
  }

  export type PembayaranSumAggregateInputType = {
    nominal_pembayaran_hutang?: true
  }

  export type PembayaranMinAggregateInputType = {
    id?: true
    id_pesanan_pembelian?: true
    id_faktur?: true
    id_supplier?: true
    invoice_pembayaran_hutang?: true
    nama_pembayaran_hutang?: true
    nominal_pembayaran_hutang?: true
    created_at?: true
  }

  export type PembayaranMaxAggregateInputType = {
    id?: true
    id_pesanan_pembelian?: true
    id_faktur?: true
    id_supplier?: true
    invoice_pembayaran_hutang?: true
    nama_pembayaran_hutang?: true
    nominal_pembayaran_hutang?: true
    created_at?: true
  }

  export type PembayaranCountAggregateInputType = {
    id?: true
    id_pesanan_pembelian?: true
    id_faktur?: true
    id_supplier?: true
    invoice_pembayaran_hutang?: true
    nama_pembayaran_hutang?: true
    nominal_pembayaran_hutang?: true
    created_at?: true
    _all?: true
  }

  export type PembayaranAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pembayaran to aggregate.
     */
    where?: PembayaranWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pembayarans to fetch.
     */
    orderBy?: PembayaranOrderByWithRelationInput | PembayaranOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PembayaranWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pembayarans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pembayarans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Pembayarans
    **/
    _count?: true | PembayaranCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PembayaranAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PembayaranSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PembayaranMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PembayaranMaxAggregateInputType
  }

  export type GetPembayaranAggregateType<T extends PembayaranAggregateArgs> = {
        [P in keyof T & keyof AggregatePembayaran]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePembayaran[P]>
      : GetScalarType<T[P], AggregatePembayaran[P]>
  }




  export type PembayaranGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PembayaranWhereInput
    orderBy?: PembayaranOrderByWithAggregationInput | PembayaranOrderByWithAggregationInput[]
    by: PembayaranScalarFieldEnum[] | PembayaranScalarFieldEnum
    having?: PembayaranScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PembayaranCountAggregateInputType | true
    _avg?: PembayaranAvgAggregateInputType
    _sum?: PembayaranSumAggregateInputType
    _min?: PembayaranMinAggregateInputType
    _max?: PembayaranMaxAggregateInputType
  }

  export type PembayaranGroupByOutputType = {
    id: string
    id_pesanan_pembelian: string | null
    id_faktur: string | null
    id_supplier: string | null
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at: Date
    _count: PembayaranCountAggregateOutputType | null
    _avg: PembayaranAvgAggregateOutputType | null
    _sum: PembayaranSumAggregateOutputType | null
    _min: PembayaranMinAggregateOutputType | null
    _max: PembayaranMaxAggregateOutputType | null
  }

  type GetPembayaranGroupByPayload<T extends PembayaranGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PembayaranGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PembayaranGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PembayaranGroupByOutputType[P]>
            : GetScalarType<T[P], PembayaranGroupByOutputType[P]>
        }
      >
    >


  export type PembayaranSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_pesanan_pembelian?: boolean
    id_faktur?: boolean
    id_supplier?: boolean
    invoice_pembayaran_hutang?: boolean
    nama_pembayaran_hutang?: boolean
    nominal_pembayaran_hutang?: boolean
    created_at?: boolean
    pesanan_pembelian?: boolean | Pembayaran$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Pembayaran$fakturArgs<ExtArgs>
    supplier?: boolean | Pembayaran$supplierArgs<ExtArgs>
  }, ExtArgs["result"]["pembayaran"]>

  export type PembayaranSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_pesanan_pembelian?: boolean
    id_faktur?: boolean
    id_supplier?: boolean
    invoice_pembayaran_hutang?: boolean
    nama_pembayaran_hutang?: boolean
    nominal_pembayaran_hutang?: boolean
    created_at?: boolean
    pesanan_pembelian?: boolean | Pembayaran$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Pembayaran$fakturArgs<ExtArgs>
    supplier?: boolean | Pembayaran$supplierArgs<ExtArgs>
  }, ExtArgs["result"]["pembayaran"]>

  export type PembayaranSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    id_pesanan_pembelian?: boolean
    id_faktur?: boolean
    id_supplier?: boolean
    invoice_pembayaran_hutang?: boolean
    nama_pembayaran_hutang?: boolean
    nominal_pembayaran_hutang?: boolean
    created_at?: boolean
    pesanan_pembelian?: boolean | Pembayaran$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Pembayaran$fakturArgs<ExtArgs>
    supplier?: boolean | Pembayaran$supplierArgs<ExtArgs>
  }, ExtArgs["result"]["pembayaran"]>

  export type PembayaranSelectScalar = {
    id?: boolean
    id_pesanan_pembelian?: boolean
    id_faktur?: boolean
    id_supplier?: boolean
    invoice_pembayaran_hutang?: boolean
    nama_pembayaran_hutang?: boolean
    nominal_pembayaran_hutang?: boolean
    created_at?: boolean
  }

  export type PembayaranOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "id_pesanan_pembelian" | "id_faktur" | "id_supplier" | "invoice_pembayaran_hutang" | "nama_pembayaran_hutang" | "nominal_pembayaran_hutang" | "created_at", ExtArgs["result"]["pembayaran"]>
  export type PembayaranInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pesanan_pembelian?: boolean | Pembayaran$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Pembayaran$fakturArgs<ExtArgs>
    supplier?: boolean | Pembayaran$supplierArgs<ExtArgs>
  }
  export type PembayaranIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pesanan_pembelian?: boolean | Pembayaran$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Pembayaran$fakturArgs<ExtArgs>
    supplier?: boolean | Pembayaran$supplierArgs<ExtArgs>
  }
  export type PembayaranIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pesanan_pembelian?: boolean | Pembayaran$pesanan_pembelianArgs<ExtArgs>
    faktur?: boolean | Pembayaran$fakturArgs<ExtArgs>
    supplier?: boolean | Pembayaran$supplierArgs<ExtArgs>
  }

  export type $PembayaranPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Pembayaran"
    objects: {
      pesanan_pembelian: Prisma.$PesananPembelianPayload<ExtArgs> | null
      faktur: Prisma.$FakturPayload<ExtArgs> | null
      supplier: Prisma.$SupplierPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      id_pesanan_pembelian: string | null
      id_faktur: string | null
      id_supplier: string | null
      invoice_pembayaran_hutang: string
      nama_pembayaran_hutang: string
      nominal_pembayaran_hutang: number
      created_at: Date
    }, ExtArgs["result"]["pembayaran"]>
    composites: {}
  }

  type PembayaranGetPayload<S extends boolean | null | undefined | PembayaranDefaultArgs> = $Result.GetResult<Prisma.$PembayaranPayload, S>

  type PembayaranCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PembayaranFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PembayaranCountAggregateInputType | true
    }

  export interface PembayaranDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Pembayaran'], meta: { name: 'Pembayaran' } }
    /**
     * Find zero or one Pembayaran that matches the filter.
     * @param {PembayaranFindUniqueArgs} args - Arguments to find a Pembayaran
     * @example
     * // Get one Pembayaran
     * const pembayaran = await prisma.pembayaran.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PembayaranFindUniqueArgs>(args: SelectSubset<T, PembayaranFindUniqueArgs<ExtArgs>>): Prisma__PembayaranClient<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Pembayaran that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PembayaranFindUniqueOrThrowArgs} args - Arguments to find a Pembayaran
     * @example
     * // Get one Pembayaran
     * const pembayaran = await prisma.pembayaran.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PembayaranFindUniqueOrThrowArgs>(args: SelectSubset<T, PembayaranFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PembayaranClient<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pembayaran that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PembayaranFindFirstArgs} args - Arguments to find a Pembayaran
     * @example
     * // Get one Pembayaran
     * const pembayaran = await prisma.pembayaran.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PembayaranFindFirstArgs>(args?: SelectSubset<T, PembayaranFindFirstArgs<ExtArgs>>): Prisma__PembayaranClient<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pembayaran that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PembayaranFindFirstOrThrowArgs} args - Arguments to find a Pembayaran
     * @example
     * // Get one Pembayaran
     * const pembayaran = await prisma.pembayaran.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PembayaranFindFirstOrThrowArgs>(args?: SelectSubset<T, PembayaranFindFirstOrThrowArgs<ExtArgs>>): Prisma__PembayaranClient<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Pembayarans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PembayaranFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Pembayarans
     * const pembayarans = await prisma.pembayaran.findMany()
     * 
     * // Get first 10 Pembayarans
     * const pembayarans = await prisma.pembayaran.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pembayaranWithIdOnly = await prisma.pembayaran.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PembayaranFindManyArgs>(args?: SelectSubset<T, PembayaranFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Pembayaran.
     * @param {PembayaranCreateArgs} args - Arguments to create a Pembayaran.
     * @example
     * // Create one Pembayaran
     * const Pembayaran = await prisma.pembayaran.create({
     *   data: {
     *     // ... data to create a Pembayaran
     *   }
     * })
     * 
     */
    create<T extends PembayaranCreateArgs>(args: SelectSubset<T, PembayaranCreateArgs<ExtArgs>>): Prisma__PembayaranClient<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Pembayarans.
     * @param {PembayaranCreateManyArgs} args - Arguments to create many Pembayarans.
     * @example
     * // Create many Pembayarans
     * const pembayaran = await prisma.pembayaran.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PembayaranCreateManyArgs>(args?: SelectSubset<T, PembayaranCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Pembayarans and returns the data saved in the database.
     * @param {PembayaranCreateManyAndReturnArgs} args - Arguments to create many Pembayarans.
     * @example
     * // Create many Pembayarans
     * const pembayaran = await prisma.pembayaran.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Pembayarans and only return the `id`
     * const pembayaranWithIdOnly = await prisma.pembayaran.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PembayaranCreateManyAndReturnArgs>(args?: SelectSubset<T, PembayaranCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Pembayaran.
     * @param {PembayaranDeleteArgs} args - Arguments to delete one Pembayaran.
     * @example
     * // Delete one Pembayaran
     * const Pembayaran = await prisma.pembayaran.delete({
     *   where: {
     *     // ... filter to delete one Pembayaran
     *   }
     * })
     * 
     */
    delete<T extends PembayaranDeleteArgs>(args: SelectSubset<T, PembayaranDeleteArgs<ExtArgs>>): Prisma__PembayaranClient<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Pembayaran.
     * @param {PembayaranUpdateArgs} args - Arguments to update one Pembayaran.
     * @example
     * // Update one Pembayaran
     * const pembayaran = await prisma.pembayaran.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PembayaranUpdateArgs>(args: SelectSubset<T, PembayaranUpdateArgs<ExtArgs>>): Prisma__PembayaranClient<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Pembayarans.
     * @param {PembayaranDeleteManyArgs} args - Arguments to filter Pembayarans to delete.
     * @example
     * // Delete a few Pembayarans
     * const { count } = await prisma.pembayaran.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PembayaranDeleteManyArgs>(args?: SelectSubset<T, PembayaranDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pembayarans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PembayaranUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Pembayarans
     * const pembayaran = await prisma.pembayaran.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PembayaranUpdateManyArgs>(args: SelectSubset<T, PembayaranUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pembayarans and returns the data updated in the database.
     * @param {PembayaranUpdateManyAndReturnArgs} args - Arguments to update many Pembayarans.
     * @example
     * // Update many Pembayarans
     * const pembayaran = await prisma.pembayaran.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Pembayarans and only return the `id`
     * const pembayaranWithIdOnly = await prisma.pembayaran.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PembayaranUpdateManyAndReturnArgs>(args: SelectSubset<T, PembayaranUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Pembayaran.
     * @param {PembayaranUpsertArgs} args - Arguments to update or create a Pembayaran.
     * @example
     * // Update or create a Pembayaran
     * const pembayaran = await prisma.pembayaran.upsert({
     *   create: {
     *     // ... data to create a Pembayaran
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Pembayaran we want to update
     *   }
     * })
     */
    upsert<T extends PembayaranUpsertArgs>(args: SelectSubset<T, PembayaranUpsertArgs<ExtArgs>>): Prisma__PembayaranClient<$Result.GetResult<Prisma.$PembayaranPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Pembayarans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PembayaranCountArgs} args - Arguments to filter Pembayarans to count.
     * @example
     * // Count the number of Pembayarans
     * const count = await prisma.pembayaran.count({
     *   where: {
     *     // ... the filter for the Pembayarans we want to count
     *   }
     * })
    **/
    count<T extends PembayaranCountArgs>(
      args?: Subset<T, PembayaranCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PembayaranCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Pembayaran.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PembayaranAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PembayaranAggregateArgs>(args: Subset<T, PembayaranAggregateArgs>): Prisma.PrismaPromise<GetPembayaranAggregateType<T>>

    /**
     * Group by Pembayaran.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PembayaranGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PembayaranGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PembayaranGroupByArgs['orderBy'] }
        : { orderBy?: PembayaranGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PembayaranGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPembayaranGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Pembayaran model
   */
  readonly fields: PembayaranFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Pembayaran.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PembayaranClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    pesanan_pembelian<T extends Pembayaran$pesanan_pembelianArgs<ExtArgs> = {}>(args?: Subset<T, Pembayaran$pesanan_pembelianArgs<ExtArgs>>): Prisma__PesananPembelianClient<$Result.GetResult<Prisma.$PesananPembelianPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    faktur<T extends Pembayaran$fakturArgs<ExtArgs> = {}>(args?: Subset<T, Pembayaran$fakturArgs<ExtArgs>>): Prisma__FakturClient<$Result.GetResult<Prisma.$FakturPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    supplier<T extends Pembayaran$supplierArgs<ExtArgs> = {}>(args?: Subset<T, Pembayaran$supplierArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Pembayaran model
   */
  interface PembayaranFieldRefs {
    readonly id: FieldRef<"Pembayaran", 'String'>
    readonly id_pesanan_pembelian: FieldRef<"Pembayaran", 'String'>
    readonly id_faktur: FieldRef<"Pembayaran", 'String'>
    readonly id_supplier: FieldRef<"Pembayaran", 'String'>
    readonly invoice_pembayaran_hutang: FieldRef<"Pembayaran", 'String'>
    readonly nama_pembayaran_hutang: FieldRef<"Pembayaran", 'String'>
    readonly nominal_pembayaran_hutang: FieldRef<"Pembayaran", 'Float'>
    readonly created_at: FieldRef<"Pembayaran", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Pembayaran findUnique
   */
  export type PembayaranFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    /**
     * Filter, which Pembayaran to fetch.
     */
    where: PembayaranWhereUniqueInput
  }

  /**
   * Pembayaran findUniqueOrThrow
   */
  export type PembayaranFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    /**
     * Filter, which Pembayaran to fetch.
     */
    where: PembayaranWhereUniqueInput
  }

  /**
   * Pembayaran findFirst
   */
  export type PembayaranFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    /**
     * Filter, which Pembayaran to fetch.
     */
    where?: PembayaranWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pembayarans to fetch.
     */
    orderBy?: PembayaranOrderByWithRelationInput | PembayaranOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pembayarans.
     */
    cursor?: PembayaranWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pembayarans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pembayarans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pembayarans.
     */
    distinct?: PembayaranScalarFieldEnum | PembayaranScalarFieldEnum[]
  }

  /**
   * Pembayaran findFirstOrThrow
   */
  export type PembayaranFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    /**
     * Filter, which Pembayaran to fetch.
     */
    where?: PembayaranWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pembayarans to fetch.
     */
    orderBy?: PembayaranOrderByWithRelationInput | PembayaranOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pembayarans.
     */
    cursor?: PembayaranWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pembayarans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pembayarans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pembayarans.
     */
    distinct?: PembayaranScalarFieldEnum | PembayaranScalarFieldEnum[]
  }

  /**
   * Pembayaran findMany
   */
  export type PembayaranFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    /**
     * Filter, which Pembayarans to fetch.
     */
    where?: PembayaranWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pembayarans to fetch.
     */
    orderBy?: PembayaranOrderByWithRelationInput | PembayaranOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Pembayarans.
     */
    cursor?: PembayaranWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pembayarans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pembayarans.
     */
    skip?: number
    distinct?: PembayaranScalarFieldEnum | PembayaranScalarFieldEnum[]
  }

  /**
   * Pembayaran create
   */
  export type PembayaranCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    /**
     * The data needed to create a Pembayaran.
     */
    data: XOR<PembayaranCreateInput, PembayaranUncheckedCreateInput>
  }

  /**
   * Pembayaran createMany
   */
  export type PembayaranCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Pembayarans.
     */
    data: PembayaranCreateManyInput | PembayaranCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Pembayaran createManyAndReturn
   */
  export type PembayaranCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * The data used to create many Pembayarans.
     */
    data: PembayaranCreateManyInput | PembayaranCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Pembayaran update
   */
  export type PembayaranUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    /**
     * The data needed to update a Pembayaran.
     */
    data: XOR<PembayaranUpdateInput, PembayaranUncheckedUpdateInput>
    /**
     * Choose, which Pembayaran to update.
     */
    where: PembayaranWhereUniqueInput
  }

  /**
   * Pembayaran updateMany
   */
  export type PembayaranUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Pembayarans.
     */
    data: XOR<PembayaranUpdateManyMutationInput, PembayaranUncheckedUpdateManyInput>
    /**
     * Filter which Pembayarans to update
     */
    where?: PembayaranWhereInput
    /**
     * Limit how many Pembayarans to update.
     */
    limit?: number
  }

  /**
   * Pembayaran updateManyAndReturn
   */
  export type PembayaranUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * The data used to update Pembayarans.
     */
    data: XOR<PembayaranUpdateManyMutationInput, PembayaranUncheckedUpdateManyInput>
    /**
     * Filter which Pembayarans to update
     */
    where?: PembayaranWhereInput
    /**
     * Limit how many Pembayarans to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Pembayaran upsert
   */
  export type PembayaranUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    /**
     * The filter to search for the Pembayaran to update in case it exists.
     */
    where: PembayaranWhereUniqueInput
    /**
     * In case the Pembayaran found by the `where` argument doesn't exist, create a new Pembayaran with this data.
     */
    create: XOR<PembayaranCreateInput, PembayaranUncheckedCreateInput>
    /**
     * In case the Pembayaran was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PembayaranUpdateInput, PembayaranUncheckedUpdateInput>
  }

  /**
   * Pembayaran delete
   */
  export type PembayaranDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
    /**
     * Filter which Pembayaran to delete.
     */
    where: PembayaranWhereUniqueInput
  }

  /**
   * Pembayaran deleteMany
   */
  export type PembayaranDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pembayarans to delete
     */
    where?: PembayaranWhereInput
    /**
     * Limit how many Pembayarans to delete.
     */
    limit?: number
  }

  /**
   * Pembayaran.pesanan_pembelian
   */
  export type Pembayaran$pesanan_pembelianArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PesananPembelian
     */
    select?: PesananPembelianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PesananPembelian
     */
    omit?: PesananPembelianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PesananPembelianInclude<ExtArgs> | null
    where?: PesananPembelianWhereInput
  }

  /**
   * Pembayaran.faktur
   */
  export type Pembayaran$fakturArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faktur
     */
    select?: FakturSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faktur
     */
    omit?: FakturOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakturInclude<ExtArgs> | null
    where?: FakturWhereInput
  }

  /**
   * Pembayaran.supplier
   */
  export type Pembayaran$supplierArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    where?: SupplierWhereInput
  }

  /**
   * Pembayaran without action
   */
  export type PembayaranDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pembayaran
     */
    select?: PembayaranSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pembayaran
     */
    omit?: PembayaranOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PembayaranInclude<ExtArgs> | null
  }


  /**
   * Model ActivityLog
   */

  export type AggregateActivityLog = {
    _count: ActivityLogCountAggregateOutputType | null
    _min: ActivityLogMinAggregateOutputType | null
    _max: ActivityLogMaxAggregateOutputType | null
  }

  export type ActivityLogMinAggregateOutputType = {
    id: string | null
    module: string | null
    reference_id: string | null
    action: $Enums.LogAction | null
    description: string | null
    created_by: string | null
    created_at: Date | null
  }

  export type ActivityLogMaxAggregateOutputType = {
    id: string | null
    module: string | null
    reference_id: string | null
    action: $Enums.LogAction | null
    description: string | null
    created_by: string | null
    created_at: Date | null
  }

  export type ActivityLogCountAggregateOutputType = {
    id: number
    module: number
    reference_id: number
    action: number
    description: number
    created_by: number
    created_at: number
    _all: number
  }


  export type ActivityLogMinAggregateInputType = {
    id?: true
    module?: true
    reference_id?: true
    action?: true
    description?: true
    created_by?: true
    created_at?: true
  }

  export type ActivityLogMaxAggregateInputType = {
    id?: true
    module?: true
    reference_id?: true
    action?: true
    description?: true
    created_by?: true
    created_at?: true
  }

  export type ActivityLogCountAggregateInputType = {
    id?: true
    module?: true
    reference_id?: true
    action?: true
    description?: true
    created_by?: true
    created_at?: true
    _all?: true
  }

  export type ActivityLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ActivityLog to aggregate.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ActivityLogs
    **/
    _count?: true | ActivityLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ActivityLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ActivityLogMaxAggregateInputType
  }

  export type GetActivityLogAggregateType<T extends ActivityLogAggregateArgs> = {
        [P in keyof T & keyof AggregateActivityLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateActivityLog[P]>
      : GetScalarType<T[P], AggregateActivityLog[P]>
  }




  export type ActivityLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ActivityLogWhereInput
    orderBy?: ActivityLogOrderByWithAggregationInput | ActivityLogOrderByWithAggregationInput[]
    by: ActivityLogScalarFieldEnum[] | ActivityLogScalarFieldEnum
    having?: ActivityLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ActivityLogCountAggregateInputType | true
    _min?: ActivityLogMinAggregateInputType
    _max?: ActivityLogMaxAggregateInputType
  }

  export type ActivityLogGroupByOutputType = {
    id: string
    module: string
    reference_id: string
    action: $Enums.LogAction
    description: string | null
    created_by: string
    created_at: Date
    _count: ActivityLogCountAggregateOutputType | null
    _min: ActivityLogMinAggregateOutputType | null
    _max: ActivityLogMaxAggregateOutputType | null
  }

  type GetActivityLogGroupByPayload<T extends ActivityLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ActivityLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ActivityLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ActivityLogGroupByOutputType[P]>
            : GetScalarType<T[P], ActivityLogGroupByOutputType[P]>
        }
      >
    >


  export type ActivityLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    module?: boolean
    reference_id?: boolean
    action?: boolean
    description?: boolean
    created_by?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["activityLog"]>

  export type ActivityLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    module?: boolean
    reference_id?: boolean
    action?: boolean
    description?: boolean
    created_by?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["activityLog"]>

  export type ActivityLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    module?: boolean
    reference_id?: boolean
    action?: boolean
    description?: boolean
    created_by?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["activityLog"]>

  export type ActivityLogSelectScalar = {
    id?: boolean
    module?: boolean
    reference_id?: boolean
    action?: boolean
    description?: boolean
    created_by?: boolean
    created_at?: boolean
  }

  export type ActivityLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "module" | "reference_id" | "action" | "description" | "created_by" | "created_at", ExtArgs["result"]["activityLog"]>

  export type $ActivityLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ActivityLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      module: string
      reference_id: string
      action: $Enums.LogAction
      description: string | null
      created_by: string
      created_at: Date
    }, ExtArgs["result"]["activityLog"]>
    composites: {}
  }

  type ActivityLogGetPayload<S extends boolean | null | undefined | ActivityLogDefaultArgs> = $Result.GetResult<Prisma.$ActivityLogPayload, S>

  type ActivityLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ActivityLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ActivityLogCountAggregateInputType | true
    }

  export interface ActivityLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ActivityLog'], meta: { name: 'ActivityLog' } }
    /**
     * Find zero or one ActivityLog that matches the filter.
     * @param {ActivityLogFindUniqueArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ActivityLogFindUniqueArgs>(args: SelectSubset<T, ActivityLogFindUniqueArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ActivityLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ActivityLogFindUniqueOrThrowArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ActivityLogFindUniqueOrThrowArgs>(args: SelectSubset<T, ActivityLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ActivityLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogFindFirstArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ActivityLogFindFirstArgs>(args?: SelectSubset<T, ActivityLogFindFirstArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ActivityLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogFindFirstOrThrowArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ActivityLogFindFirstOrThrowArgs>(args?: SelectSubset<T, ActivityLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ActivityLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ActivityLogs
     * const activityLogs = await prisma.activityLog.findMany()
     * 
     * // Get first 10 ActivityLogs
     * const activityLogs = await prisma.activityLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const activityLogWithIdOnly = await prisma.activityLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ActivityLogFindManyArgs>(args?: SelectSubset<T, ActivityLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ActivityLog.
     * @param {ActivityLogCreateArgs} args - Arguments to create a ActivityLog.
     * @example
     * // Create one ActivityLog
     * const ActivityLog = await prisma.activityLog.create({
     *   data: {
     *     // ... data to create a ActivityLog
     *   }
     * })
     * 
     */
    create<T extends ActivityLogCreateArgs>(args: SelectSubset<T, ActivityLogCreateArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ActivityLogs.
     * @param {ActivityLogCreateManyArgs} args - Arguments to create many ActivityLogs.
     * @example
     * // Create many ActivityLogs
     * const activityLog = await prisma.activityLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ActivityLogCreateManyArgs>(args?: SelectSubset<T, ActivityLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ActivityLogs and returns the data saved in the database.
     * @param {ActivityLogCreateManyAndReturnArgs} args - Arguments to create many ActivityLogs.
     * @example
     * // Create many ActivityLogs
     * const activityLog = await prisma.activityLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ActivityLogs and only return the `id`
     * const activityLogWithIdOnly = await prisma.activityLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ActivityLogCreateManyAndReturnArgs>(args?: SelectSubset<T, ActivityLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ActivityLog.
     * @param {ActivityLogDeleteArgs} args - Arguments to delete one ActivityLog.
     * @example
     * // Delete one ActivityLog
     * const ActivityLog = await prisma.activityLog.delete({
     *   where: {
     *     // ... filter to delete one ActivityLog
     *   }
     * })
     * 
     */
    delete<T extends ActivityLogDeleteArgs>(args: SelectSubset<T, ActivityLogDeleteArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ActivityLog.
     * @param {ActivityLogUpdateArgs} args - Arguments to update one ActivityLog.
     * @example
     * // Update one ActivityLog
     * const activityLog = await prisma.activityLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ActivityLogUpdateArgs>(args: SelectSubset<T, ActivityLogUpdateArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ActivityLogs.
     * @param {ActivityLogDeleteManyArgs} args - Arguments to filter ActivityLogs to delete.
     * @example
     * // Delete a few ActivityLogs
     * const { count } = await prisma.activityLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ActivityLogDeleteManyArgs>(args?: SelectSubset<T, ActivityLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ActivityLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ActivityLogs
     * const activityLog = await prisma.activityLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ActivityLogUpdateManyArgs>(args: SelectSubset<T, ActivityLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ActivityLogs and returns the data updated in the database.
     * @param {ActivityLogUpdateManyAndReturnArgs} args - Arguments to update many ActivityLogs.
     * @example
     * // Update many ActivityLogs
     * const activityLog = await prisma.activityLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ActivityLogs and only return the `id`
     * const activityLogWithIdOnly = await prisma.activityLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ActivityLogUpdateManyAndReturnArgs>(args: SelectSubset<T, ActivityLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ActivityLog.
     * @param {ActivityLogUpsertArgs} args - Arguments to update or create a ActivityLog.
     * @example
     * // Update or create a ActivityLog
     * const activityLog = await prisma.activityLog.upsert({
     *   create: {
     *     // ... data to create a ActivityLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ActivityLog we want to update
     *   }
     * })
     */
    upsert<T extends ActivityLogUpsertArgs>(args: SelectSubset<T, ActivityLogUpsertArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ActivityLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogCountArgs} args - Arguments to filter ActivityLogs to count.
     * @example
     * // Count the number of ActivityLogs
     * const count = await prisma.activityLog.count({
     *   where: {
     *     // ... the filter for the ActivityLogs we want to count
     *   }
     * })
    **/
    count<T extends ActivityLogCountArgs>(
      args?: Subset<T, ActivityLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ActivityLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ActivityLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ActivityLogAggregateArgs>(args: Subset<T, ActivityLogAggregateArgs>): Prisma.PrismaPromise<GetActivityLogAggregateType<T>>

    /**
     * Group by ActivityLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ActivityLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ActivityLogGroupByArgs['orderBy'] }
        : { orderBy?: ActivityLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ActivityLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetActivityLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ActivityLog model
   */
  readonly fields: ActivityLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ActivityLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ActivityLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ActivityLog model
   */
  interface ActivityLogFieldRefs {
    readonly id: FieldRef<"ActivityLog", 'String'>
    readonly module: FieldRef<"ActivityLog", 'String'>
    readonly reference_id: FieldRef<"ActivityLog", 'String'>
    readonly action: FieldRef<"ActivityLog", 'LogAction'>
    readonly description: FieldRef<"ActivityLog", 'String'>
    readonly created_by: FieldRef<"ActivityLog", 'String'>
    readonly created_at: FieldRef<"ActivityLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ActivityLog findUnique
   */
  export type ActivityLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog findUniqueOrThrow
   */
  export type ActivityLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog findFirst
   */
  export type ActivityLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ActivityLogs.
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ActivityLogs.
     */
    distinct?: ActivityLogScalarFieldEnum | ActivityLogScalarFieldEnum[]
  }

  /**
   * ActivityLog findFirstOrThrow
   */
  export type ActivityLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ActivityLogs.
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ActivityLogs.
     */
    distinct?: ActivityLogScalarFieldEnum | ActivityLogScalarFieldEnum[]
  }

  /**
   * ActivityLog findMany
   */
  export type ActivityLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter, which ActivityLogs to fetch.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ActivityLogs.
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    distinct?: ActivityLogScalarFieldEnum | ActivityLogScalarFieldEnum[]
  }

  /**
   * ActivityLog create
   */
  export type ActivityLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * The data needed to create a ActivityLog.
     */
    data: XOR<ActivityLogCreateInput, ActivityLogUncheckedCreateInput>
  }

  /**
   * ActivityLog createMany
   */
  export type ActivityLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ActivityLogs.
     */
    data: ActivityLogCreateManyInput | ActivityLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ActivityLog createManyAndReturn
   */
  export type ActivityLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * The data used to create many ActivityLogs.
     */
    data: ActivityLogCreateManyInput | ActivityLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ActivityLog update
   */
  export type ActivityLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * The data needed to update a ActivityLog.
     */
    data: XOR<ActivityLogUpdateInput, ActivityLogUncheckedUpdateInput>
    /**
     * Choose, which ActivityLog to update.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog updateMany
   */
  export type ActivityLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ActivityLogs.
     */
    data: XOR<ActivityLogUpdateManyMutationInput, ActivityLogUncheckedUpdateManyInput>
    /**
     * Filter which ActivityLogs to update
     */
    where?: ActivityLogWhereInput
    /**
     * Limit how many ActivityLogs to update.
     */
    limit?: number
  }

  /**
   * ActivityLog updateManyAndReturn
   */
  export type ActivityLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * The data used to update ActivityLogs.
     */
    data: XOR<ActivityLogUpdateManyMutationInput, ActivityLogUncheckedUpdateManyInput>
    /**
     * Filter which ActivityLogs to update
     */
    where?: ActivityLogWhereInput
    /**
     * Limit how many ActivityLogs to update.
     */
    limit?: number
  }

  /**
   * ActivityLog upsert
   */
  export type ActivityLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * The filter to search for the ActivityLog to update in case it exists.
     */
    where: ActivityLogWhereUniqueInput
    /**
     * In case the ActivityLog found by the `where` argument doesn't exist, create a new ActivityLog with this data.
     */
    create: XOR<ActivityLogCreateInput, ActivityLogUncheckedCreateInput>
    /**
     * In case the ActivityLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ActivityLogUpdateInput, ActivityLogUncheckedUpdateInput>
  }

  /**
   * ActivityLog delete
   */
  export type ActivityLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter which ActivityLog to delete.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog deleteMany
   */
  export type ActivityLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ActivityLogs to delete
     */
    where?: ActivityLogWhereInput
    /**
     * Limit how many ActivityLogs to delete.
     */
    limit?: number
  }

  /**
   * ActivityLog without action
   */
  export type ActivityLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const RoleScalarFieldEnum: {
    id: 'id',
    name: 'name',
    created_at: 'created_at'
  };

  export type RoleScalarFieldEnum = (typeof RoleScalarFieldEnum)[keyof typeof RoleScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    id_role: 'id_role',
    created_at: 'created_at'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const AkunScalarFieldEnum: {
    id: 'id',
    kode: 'kode',
    nama: 'nama',
    total: 'total',
    created_at: 'created_at',
    deleted_at: 'deleted_at'
  };

  export type AkunScalarFieldEnum = (typeof AkunScalarFieldEnum)[keyof typeof AkunScalarFieldEnum]


  export const JurnalScalarFieldEnum: {
    id: 'id',
    id_akun: 'id_akun',
    id_pesanan_pembelian: 'id_pesanan_pembelian',
    id_hutang: 'id_hutang',
    id_faktur: 'id_faktur',
    nama_jurnal_umum: 'nama_jurnal_umum',
    debet: 'debet',
    kredit: 'kredit',
    created_at: 'created_at'
  };

  export type JurnalScalarFieldEnum = (typeof JurnalScalarFieldEnum)[keyof typeof JurnalScalarFieldEnum]


  export const BukuBesarScalarFieldEnum: {
    id: 'id',
    id_akun: 'id_akun',
    id_pesanan_pembelian: 'id_pesanan_pembelian',
    id_hutang: 'id_hutang',
    id_faktur: 'id_faktur',
    nama_buku_besar: 'nama_buku_besar',
    debet: 'debet',
    kredit: 'kredit',
    saldo: 'saldo',
    created_at: 'created_at'
  };

  export type BukuBesarScalarFieldEnum = (typeof BukuBesarScalarFieldEnum)[keyof typeof BukuBesarScalarFieldEnum]


  export const SupplierScalarFieldEnum: {
    id: 'id',
    nama: 'nama',
    telp: 'telp',
    saldo_hutang: 'saldo_hutang',
    created_at: 'created_at',
    deleted_at: 'deleted_at'
  };

  export type SupplierScalarFieldEnum = (typeof SupplierScalarFieldEnum)[keyof typeof SupplierScalarFieldEnum]


  export const PermintaanPembelianScalarFieldEnum: {
    id: 'id',
    nama_produk: 'nama_produk',
    harga: 'harga',
    qty: 'qty',
    total: 'total',
    id_supplier: 'id_supplier',
    created_at: 'created_at',
    deleted_at: 'deleted_at'
  };

  export type PermintaanPembelianScalarFieldEnum = (typeof PermintaanPembelianScalarFieldEnum)[keyof typeof PermintaanPembelianScalarFieldEnum]


  export const PesananPembelianScalarFieldEnum: {
    id: 'id',
    id_akun: 'id_akun',
    id_supplier: 'id_supplier',
    id_permintaan_pembelian: 'id_permintaan_pembelian',
    invoice: 'invoice',
    nama_pesanan: 'nama_pesanan',
    total: 'total',
    tipe_pembayaran: 'tipe_pembayaran',
    nominal_pembayaran: 'nominal_pembayaran',
    tanggal_jatuh_tempo: 'tanggal_jatuh_tempo',
    created_at: 'created_at'
  };

  export type PesananPembelianScalarFieldEnum = (typeof PesananPembelianScalarFieldEnum)[keyof typeof PesananPembelianScalarFieldEnum]


  export const PenerimaanBarangScalarFieldEnum: {
    id: 'id',
    id_pesanan_pembelian: 'id_pesanan_pembelian',
    tanggal_penerimaan: 'tanggal_penerimaan',
    invoice_no: 'invoice_no',
    nama_produk: 'nama_produk',
    kuantitas: 'kuantitas',
    status_pembayaran: 'status_pembayaran',
    created_at: 'created_at'
  };

  export type PenerimaanBarangScalarFieldEnum = (typeof PenerimaanBarangScalarFieldEnum)[keyof typeof PenerimaanBarangScalarFieldEnum]


  export const FakturScalarFieldEnum: {
    id: 'id',
    nomor_faktur: 'nomor_faktur',
    id_pesanan_pembelian: 'id_pesanan_pembelian',
    id_penerimaan_barang: 'id_penerimaan_barang',
    id_supplier: 'id_supplier',
    total_tagihan: 'total_tagihan',
    status_faktur: 'status_faktur',
    created_at: 'created_at'
  };

  export type FakturScalarFieldEnum = (typeof FakturScalarFieldEnum)[keyof typeof FakturScalarFieldEnum]


  export const PembayaranScalarFieldEnum: {
    id: 'id',
    id_pesanan_pembelian: 'id_pesanan_pembelian',
    id_faktur: 'id_faktur',
    id_supplier: 'id_supplier',
    invoice_pembayaran_hutang: 'invoice_pembayaran_hutang',
    nama_pembayaran_hutang: 'nama_pembayaran_hutang',
    nominal_pembayaran_hutang: 'nominal_pembayaran_hutang',
    created_at: 'created_at'
  };

  export type PembayaranScalarFieldEnum = (typeof PembayaranScalarFieldEnum)[keyof typeof PembayaranScalarFieldEnum]


  export const ActivityLogScalarFieldEnum: {
    id: 'id',
    module: 'module',
    reference_id: 'reference_id',
    action: 'action',
    description: 'description',
    created_by: 'created_by',
    created_at: 'created_at'
  };

  export type ActivityLogScalarFieldEnum = (typeof ActivityLogScalarFieldEnum)[keyof typeof ActivityLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'TipePembayaran'
   */
  export type EnumTipePembayaranFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TipePembayaran'>
    


  /**
   * Reference to a field of type 'TipePembayaran[]'
   */
  export type ListEnumTipePembayaranFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TipePembayaran[]'>
    


  /**
   * Reference to a field of type 'StatusFaktur'
   */
  export type EnumStatusFakturFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusFaktur'>
    


  /**
   * Reference to a field of type 'StatusFaktur[]'
   */
  export type ListEnumStatusFakturFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusFaktur[]'>
    


  /**
   * Reference to a field of type 'LogAction'
   */
  export type EnumLogActionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LogAction'>
    


  /**
   * Reference to a field of type 'LogAction[]'
   */
  export type ListEnumLogActionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LogAction[]'>
    
  /**
   * Deep Input Types
   */


  export type RoleWhereInput = {
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    id?: StringFilter<"Role"> | string
    name?: StringFilter<"Role"> | string
    created_at?: DateTimeFilter<"Role"> | Date | string
    users?: UserListRelationFilter
  }

  export type RoleOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    created_at?: SortOrder
    users?: UserOrderByRelationAggregateInput
  }

  export type RoleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    created_at?: DateTimeFilter<"Role"> | Date | string
    users?: UserListRelationFilter
  }, "id" | "name">

  export type RoleOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    created_at?: SortOrder
    _count?: RoleCountOrderByAggregateInput
    _max?: RoleMaxOrderByAggregateInput
    _min?: RoleMinOrderByAggregateInput
  }

  export type RoleScalarWhereWithAggregatesInput = {
    AND?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    OR?: RoleScalarWhereWithAggregatesInput[]
    NOT?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Role"> | string
    name?: StringWithAggregatesFilter<"Role"> | string
    created_at?: DateTimeWithAggregatesFilter<"Role"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    id_role?: StringNullableFilter<"User"> | string | null
    created_at?: DateTimeFilter<"User"> | Date | string
    role?: XOR<RoleNullableScalarRelationFilter, RoleWhereInput> | null
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    id_role?: SortOrderInput | SortOrder
    created_at?: SortOrder
    role?: RoleOrderByWithRelationInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    id_role?: StringNullableFilter<"User"> | string | null
    created_at?: DateTimeFilter<"User"> | Date | string
    role?: XOR<RoleNullableScalarRelationFilter, RoleWhereInput> | null
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    id_role?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    id_role?: StringNullableWithAggregatesFilter<"User"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type AkunWhereInput = {
    AND?: AkunWhereInput | AkunWhereInput[]
    OR?: AkunWhereInput[]
    NOT?: AkunWhereInput | AkunWhereInput[]
    id?: StringFilter<"Akun"> | string
    kode?: StringFilter<"Akun"> | string
    nama?: StringFilter<"Akun"> | string
    total?: FloatFilter<"Akun"> | number
    created_at?: DateTimeFilter<"Akun"> | Date | string
    deleted_at?: DateTimeNullableFilter<"Akun"> | Date | string | null
    buku_besar?: BukuBesarListRelationFilter
    jurnal?: JurnalListRelationFilter
    pesanan_pembelian?: PesananPembelianListRelationFilter
  }

  export type AkunOrderByWithRelationInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    total?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    buku_besar?: BukuBesarOrderByRelationAggregateInput
    jurnal?: JurnalOrderByRelationAggregateInput
    pesanan_pembelian?: PesananPembelianOrderByRelationAggregateInput
  }

  export type AkunWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    kode?: string
    AND?: AkunWhereInput | AkunWhereInput[]
    OR?: AkunWhereInput[]
    NOT?: AkunWhereInput | AkunWhereInput[]
    nama?: StringFilter<"Akun"> | string
    total?: FloatFilter<"Akun"> | number
    created_at?: DateTimeFilter<"Akun"> | Date | string
    deleted_at?: DateTimeNullableFilter<"Akun"> | Date | string | null
    buku_besar?: BukuBesarListRelationFilter
    jurnal?: JurnalListRelationFilter
    pesanan_pembelian?: PesananPembelianListRelationFilter
  }, "id" | "kode">

  export type AkunOrderByWithAggregationInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    total?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    _count?: AkunCountOrderByAggregateInput
    _avg?: AkunAvgOrderByAggregateInput
    _max?: AkunMaxOrderByAggregateInput
    _min?: AkunMinOrderByAggregateInput
    _sum?: AkunSumOrderByAggregateInput
  }

  export type AkunScalarWhereWithAggregatesInput = {
    AND?: AkunScalarWhereWithAggregatesInput | AkunScalarWhereWithAggregatesInput[]
    OR?: AkunScalarWhereWithAggregatesInput[]
    NOT?: AkunScalarWhereWithAggregatesInput | AkunScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Akun"> | string
    kode?: StringWithAggregatesFilter<"Akun"> | string
    nama?: StringWithAggregatesFilter<"Akun"> | string
    total?: FloatWithAggregatesFilter<"Akun"> | number
    created_at?: DateTimeWithAggregatesFilter<"Akun"> | Date | string
    deleted_at?: DateTimeNullableWithAggregatesFilter<"Akun"> | Date | string | null
  }

  export type JurnalWhereInput = {
    AND?: JurnalWhereInput | JurnalWhereInput[]
    OR?: JurnalWhereInput[]
    NOT?: JurnalWhereInput | JurnalWhereInput[]
    id?: StringFilter<"Jurnal"> | string
    id_akun?: StringNullableFilter<"Jurnal"> | string | null
    id_pesanan_pembelian?: StringNullableFilter<"Jurnal"> | string | null
    id_hutang?: StringNullableFilter<"Jurnal"> | string | null
    id_faktur?: StringNullableFilter<"Jurnal"> | string | null
    nama_jurnal_umum?: StringFilter<"Jurnal"> | string
    debet?: FloatFilter<"Jurnal"> | number
    kredit?: FloatFilter<"Jurnal"> | number
    created_at?: DateTimeFilter<"Jurnal"> | Date | string
    akun?: XOR<AkunNullableScalarRelationFilter, AkunWhereInput> | null
    suppliers?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
    pesanan_pembelian?: XOR<PesananPembelianNullableScalarRelationFilter, PesananPembelianWhereInput> | null
    faktur?: XOR<FakturNullableScalarRelationFilter, FakturWhereInput> | null
  }

  export type JurnalOrderByWithRelationInput = {
    id?: SortOrder
    id_akun?: SortOrderInput | SortOrder
    id_pesanan_pembelian?: SortOrderInput | SortOrder
    id_hutang?: SortOrderInput | SortOrder
    id_faktur?: SortOrderInput | SortOrder
    nama_jurnal_umum?: SortOrder
    debet?: SortOrder
    kredit?: SortOrder
    created_at?: SortOrder
    akun?: AkunOrderByWithRelationInput
    suppliers?: SupplierOrderByWithRelationInput
    pesanan_pembelian?: PesananPembelianOrderByWithRelationInput
    faktur?: FakturOrderByWithRelationInput
  }

  export type JurnalWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: JurnalWhereInput | JurnalWhereInput[]
    OR?: JurnalWhereInput[]
    NOT?: JurnalWhereInput | JurnalWhereInput[]
    id_akun?: StringNullableFilter<"Jurnal"> | string | null
    id_pesanan_pembelian?: StringNullableFilter<"Jurnal"> | string | null
    id_hutang?: StringNullableFilter<"Jurnal"> | string | null
    id_faktur?: StringNullableFilter<"Jurnal"> | string | null
    nama_jurnal_umum?: StringFilter<"Jurnal"> | string
    debet?: FloatFilter<"Jurnal"> | number
    kredit?: FloatFilter<"Jurnal"> | number
    created_at?: DateTimeFilter<"Jurnal"> | Date | string
    akun?: XOR<AkunNullableScalarRelationFilter, AkunWhereInput> | null
    suppliers?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
    pesanan_pembelian?: XOR<PesananPembelianNullableScalarRelationFilter, PesananPembelianWhereInput> | null
    faktur?: XOR<FakturNullableScalarRelationFilter, FakturWhereInput> | null
  }, "id">

  export type JurnalOrderByWithAggregationInput = {
    id?: SortOrder
    id_akun?: SortOrderInput | SortOrder
    id_pesanan_pembelian?: SortOrderInput | SortOrder
    id_hutang?: SortOrderInput | SortOrder
    id_faktur?: SortOrderInput | SortOrder
    nama_jurnal_umum?: SortOrder
    debet?: SortOrder
    kredit?: SortOrder
    created_at?: SortOrder
    _count?: JurnalCountOrderByAggregateInput
    _avg?: JurnalAvgOrderByAggregateInput
    _max?: JurnalMaxOrderByAggregateInput
    _min?: JurnalMinOrderByAggregateInput
    _sum?: JurnalSumOrderByAggregateInput
  }

  export type JurnalScalarWhereWithAggregatesInput = {
    AND?: JurnalScalarWhereWithAggregatesInput | JurnalScalarWhereWithAggregatesInput[]
    OR?: JurnalScalarWhereWithAggregatesInput[]
    NOT?: JurnalScalarWhereWithAggregatesInput | JurnalScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Jurnal"> | string
    id_akun?: StringNullableWithAggregatesFilter<"Jurnal"> | string | null
    id_pesanan_pembelian?: StringNullableWithAggregatesFilter<"Jurnal"> | string | null
    id_hutang?: StringNullableWithAggregatesFilter<"Jurnal"> | string | null
    id_faktur?: StringNullableWithAggregatesFilter<"Jurnal"> | string | null
    nama_jurnal_umum?: StringWithAggregatesFilter<"Jurnal"> | string
    debet?: FloatWithAggregatesFilter<"Jurnal"> | number
    kredit?: FloatWithAggregatesFilter<"Jurnal"> | number
    created_at?: DateTimeWithAggregatesFilter<"Jurnal"> | Date | string
  }

  export type BukuBesarWhereInput = {
    AND?: BukuBesarWhereInput | BukuBesarWhereInput[]
    OR?: BukuBesarWhereInput[]
    NOT?: BukuBesarWhereInput | BukuBesarWhereInput[]
    id?: StringFilter<"BukuBesar"> | string
    id_akun?: StringNullableFilter<"BukuBesar"> | string | null
    id_pesanan_pembelian?: StringNullableFilter<"BukuBesar"> | string | null
    id_hutang?: StringNullableFilter<"BukuBesar"> | string | null
    id_faktur?: StringNullableFilter<"BukuBesar"> | string | null
    nama_buku_besar?: StringFilter<"BukuBesar"> | string
    debet?: FloatFilter<"BukuBesar"> | number
    kredit?: FloatFilter<"BukuBesar"> | number
    saldo?: FloatFilter<"BukuBesar"> | number
    created_at?: DateTimeFilter<"BukuBesar"> | Date | string
    akun?: XOR<AkunNullableScalarRelationFilter, AkunWhereInput> | null
    suppliers?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
    pesanan_pembelian?: XOR<PesananPembelianNullableScalarRelationFilter, PesananPembelianWhereInput> | null
    faktur?: XOR<FakturNullableScalarRelationFilter, FakturWhereInput> | null
  }

  export type BukuBesarOrderByWithRelationInput = {
    id?: SortOrder
    id_akun?: SortOrderInput | SortOrder
    id_pesanan_pembelian?: SortOrderInput | SortOrder
    id_hutang?: SortOrderInput | SortOrder
    id_faktur?: SortOrderInput | SortOrder
    nama_buku_besar?: SortOrder
    debet?: SortOrder
    kredit?: SortOrder
    saldo?: SortOrder
    created_at?: SortOrder
    akun?: AkunOrderByWithRelationInput
    suppliers?: SupplierOrderByWithRelationInput
    pesanan_pembelian?: PesananPembelianOrderByWithRelationInput
    faktur?: FakturOrderByWithRelationInput
  }

  export type BukuBesarWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: BukuBesarWhereInput | BukuBesarWhereInput[]
    OR?: BukuBesarWhereInput[]
    NOT?: BukuBesarWhereInput | BukuBesarWhereInput[]
    id_akun?: StringNullableFilter<"BukuBesar"> | string | null
    id_pesanan_pembelian?: StringNullableFilter<"BukuBesar"> | string | null
    id_hutang?: StringNullableFilter<"BukuBesar"> | string | null
    id_faktur?: StringNullableFilter<"BukuBesar"> | string | null
    nama_buku_besar?: StringFilter<"BukuBesar"> | string
    debet?: FloatFilter<"BukuBesar"> | number
    kredit?: FloatFilter<"BukuBesar"> | number
    saldo?: FloatFilter<"BukuBesar"> | number
    created_at?: DateTimeFilter<"BukuBesar"> | Date | string
    akun?: XOR<AkunNullableScalarRelationFilter, AkunWhereInput> | null
    suppliers?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
    pesanan_pembelian?: XOR<PesananPembelianNullableScalarRelationFilter, PesananPembelianWhereInput> | null
    faktur?: XOR<FakturNullableScalarRelationFilter, FakturWhereInput> | null
  }, "id">

  export type BukuBesarOrderByWithAggregationInput = {
    id?: SortOrder
    id_akun?: SortOrderInput | SortOrder
    id_pesanan_pembelian?: SortOrderInput | SortOrder
    id_hutang?: SortOrderInput | SortOrder
    id_faktur?: SortOrderInput | SortOrder
    nama_buku_besar?: SortOrder
    debet?: SortOrder
    kredit?: SortOrder
    saldo?: SortOrder
    created_at?: SortOrder
    _count?: BukuBesarCountOrderByAggregateInput
    _avg?: BukuBesarAvgOrderByAggregateInput
    _max?: BukuBesarMaxOrderByAggregateInput
    _min?: BukuBesarMinOrderByAggregateInput
    _sum?: BukuBesarSumOrderByAggregateInput
  }

  export type BukuBesarScalarWhereWithAggregatesInput = {
    AND?: BukuBesarScalarWhereWithAggregatesInput | BukuBesarScalarWhereWithAggregatesInput[]
    OR?: BukuBesarScalarWhereWithAggregatesInput[]
    NOT?: BukuBesarScalarWhereWithAggregatesInput | BukuBesarScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"BukuBesar"> | string
    id_akun?: StringNullableWithAggregatesFilter<"BukuBesar"> | string | null
    id_pesanan_pembelian?: StringNullableWithAggregatesFilter<"BukuBesar"> | string | null
    id_hutang?: StringNullableWithAggregatesFilter<"BukuBesar"> | string | null
    id_faktur?: StringNullableWithAggregatesFilter<"BukuBesar"> | string | null
    nama_buku_besar?: StringWithAggregatesFilter<"BukuBesar"> | string
    debet?: FloatWithAggregatesFilter<"BukuBesar"> | number
    kredit?: FloatWithAggregatesFilter<"BukuBesar"> | number
    saldo?: FloatWithAggregatesFilter<"BukuBesar"> | number
    created_at?: DateTimeWithAggregatesFilter<"BukuBesar"> | Date | string
  }

  export type SupplierWhereInput = {
    AND?: SupplierWhereInput | SupplierWhereInput[]
    OR?: SupplierWhereInput[]
    NOT?: SupplierWhereInput | SupplierWhereInput[]
    id?: StringFilter<"Supplier"> | string
    nama?: StringFilter<"Supplier"> | string
    telp?: IntFilter<"Supplier"> | number
    saldo_hutang?: FloatFilter<"Supplier"> | number
    created_at?: DateTimeFilter<"Supplier"> | Date | string
    deleted_at?: DateTimeNullableFilter<"Supplier"> | Date | string | null
    buku_besars?: BukuBesarListRelationFilter
    jurnals?: JurnalListRelationFilter
    pesanan_pembelian?: PesananPembelianListRelationFilter
    permintaanPembelian?: PermintaanPembelianListRelationFilter
    faktur?: FakturListRelationFilter
    pembayaran?: PembayaranListRelationFilter
  }

  export type SupplierOrderByWithRelationInput = {
    id?: SortOrder
    nama?: SortOrder
    telp?: SortOrder
    saldo_hutang?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    buku_besars?: BukuBesarOrderByRelationAggregateInput
    jurnals?: JurnalOrderByRelationAggregateInput
    pesanan_pembelian?: PesananPembelianOrderByRelationAggregateInput
    permintaanPembelian?: PermintaanPembelianOrderByRelationAggregateInput
    faktur?: FakturOrderByRelationAggregateInput
    pembayaran?: PembayaranOrderByRelationAggregateInput
  }

  export type SupplierWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SupplierWhereInput | SupplierWhereInput[]
    OR?: SupplierWhereInput[]
    NOT?: SupplierWhereInput | SupplierWhereInput[]
    nama?: StringFilter<"Supplier"> | string
    telp?: IntFilter<"Supplier"> | number
    saldo_hutang?: FloatFilter<"Supplier"> | number
    created_at?: DateTimeFilter<"Supplier"> | Date | string
    deleted_at?: DateTimeNullableFilter<"Supplier"> | Date | string | null
    buku_besars?: BukuBesarListRelationFilter
    jurnals?: JurnalListRelationFilter
    pesanan_pembelian?: PesananPembelianListRelationFilter
    permintaanPembelian?: PermintaanPembelianListRelationFilter
    faktur?: FakturListRelationFilter
    pembayaran?: PembayaranListRelationFilter
  }, "id">

  export type SupplierOrderByWithAggregationInput = {
    id?: SortOrder
    nama?: SortOrder
    telp?: SortOrder
    saldo_hutang?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    _count?: SupplierCountOrderByAggregateInput
    _avg?: SupplierAvgOrderByAggregateInput
    _max?: SupplierMaxOrderByAggregateInput
    _min?: SupplierMinOrderByAggregateInput
    _sum?: SupplierSumOrderByAggregateInput
  }

  export type SupplierScalarWhereWithAggregatesInput = {
    AND?: SupplierScalarWhereWithAggregatesInput | SupplierScalarWhereWithAggregatesInput[]
    OR?: SupplierScalarWhereWithAggregatesInput[]
    NOT?: SupplierScalarWhereWithAggregatesInput | SupplierScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Supplier"> | string
    nama?: StringWithAggregatesFilter<"Supplier"> | string
    telp?: IntWithAggregatesFilter<"Supplier"> | number
    saldo_hutang?: FloatWithAggregatesFilter<"Supplier"> | number
    created_at?: DateTimeWithAggregatesFilter<"Supplier"> | Date | string
    deleted_at?: DateTimeNullableWithAggregatesFilter<"Supplier"> | Date | string | null
  }

  export type PermintaanPembelianWhereInput = {
    AND?: PermintaanPembelianWhereInput | PermintaanPembelianWhereInput[]
    OR?: PermintaanPembelianWhereInput[]
    NOT?: PermintaanPembelianWhereInput | PermintaanPembelianWhereInput[]
    id?: StringFilter<"PermintaanPembelian"> | string
    nama_produk?: StringFilter<"PermintaanPembelian"> | string
    harga?: IntFilter<"PermintaanPembelian"> | number
    qty?: IntFilter<"PermintaanPembelian"> | number
    total?: IntFilter<"PermintaanPembelian"> | number
    id_supplier?: StringNullableFilter<"PermintaanPembelian"> | string | null
    created_at?: DateTimeFilter<"PermintaanPembelian"> | Date | string
    deleted_at?: DateTimeNullableFilter<"PermintaanPembelian"> | Date | string | null
    pesanan_pembelian?: PesananPembelianListRelationFilter
    supplier?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
  }

  export type PermintaanPembelianOrderByWithRelationInput = {
    id?: SortOrder
    nama_produk?: SortOrder
    harga?: SortOrder
    qty?: SortOrder
    total?: SortOrder
    id_supplier?: SortOrderInput | SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    pesanan_pembelian?: PesananPembelianOrderByRelationAggregateInput
    supplier?: SupplierOrderByWithRelationInput
  }

  export type PermintaanPembelianWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PermintaanPembelianWhereInput | PermintaanPembelianWhereInput[]
    OR?: PermintaanPembelianWhereInput[]
    NOT?: PermintaanPembelianWhereInput | PermintaanPembelianWhereInput[]
    nama_produk?: StringFilter<"PermintaanPembelian"> | string
    harga?: IntFilter<"PermintaanPembelian"> | number
    qty?: IntFilter<"PermintaanPembelian"> | number
    total?: IntFilter<"PermintaanPembelian"> | number
    id_supplier?: StringNullableFilter<"PermintaanPembelian"> | string | null
    created_at?: DateTimeFilter<"PermintaanPembelian"> | Date | string
    deleted_at?: DateTimeNullableFilter<"PermintaanPembelian"> | Date | string | null
    pesanan_pembelian?: PesananPembelianListRelationFilter
    supplier?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
  }, "id">

  export type PermintaanPembelianOrderByWithAggregationInput = {
    id?: SortOrder
    nama_produk?: SortOrder
    harga?: SortOrder
    qty?: SortOrder
    total?: SortOrder
    id_supplier?: SortOrderInput | SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    _count?: PermintaanPembelianCountOrderByAggregateInput
    _avg?: PermintaanPembelianAvgOrderByAggregateInput
    _max?: PermintaanPembelianMaxOrderByAggregateInput
    _min?: PermintaanPembelianMinOrderByAggregateInput
    _sum?: PermintaanPembelianSumOrderByAggregateInput
  }

  export type PermintaanPembelianScalarWhereWithAggregatesInput = {
    AND?: PermintaanPembelianScalarWhereWithAggregatesInput | PermintaanPembelianScalarWhereWithAggregatesInput[]
    OR?: PermintaanPembelianScalarWhereWithAggregatesInput[]
    NOT?: PermintaanPembelianScalarWhereWithAggregatesInput | PermintaanPembelianScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PermintaanPembelian"> | string
    nama_produk?: StringWithAggregatesFilter<"PermintaanPembelian"> | string
    harga?: IntWithAggregatesFilter<"PermintaanPembelian"> | number
    qty?: IntWithAggregatesFilter<"PermintaanPembelian"> | number
    total?: IntWithAggregatesFilter<"PermintaanPembelian"> | number
    id_supplier?: StringNullableWithAggregatesFilter<"PermintaanPembelian"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"PermintaanPembelian"> | Date | string
    deleted_at?: DateTimeNullableWithAggregatesFilter<"PermintaanPembelian"> | Date | string | null
  }

  export type PesananPembelianWhereInput = {
    AND?: PesananPembelianWhereInput | PesananPembelianWhereInput[]
    OR?: PesananPembelianWhereInput[]
    NOT?: PesananPembelianWhereInput | PesananPembelianWhereInput[]
    id?: StringFilter<"PesananPembelian"> | string
    id_akun?: StringNullableFilter<"PesananPembelian"> | string | null
    id_supplier?: StringNullableFilter<"PesananPembelian"> | string | null
    id_permintaan_pembelian?: StringNullableFilter<"PesananPembelian"> | string | null
    invoice?: StringFilter<"PesananPembelian"> | string
    nama_pesanan?: StringFilter<"PesananPembelian"> | string
    total?: IntFilter<"PesananPembelian"> | number
    tipe_pembayaran?: EnumTipePembayaranFilter<"PesananPembelian"> | $Enums.TipePembayaran
    nominal_pembayaran?: IntFilter<"PesananPembelian"> | number
    tanggal_jatuh_tempo?: DateTimeFilter<"PesananPembelian"> | Date | string
    created_at?: DateTimeFilter<"PesananPembelian"> | Date | string
    akun?: XOR<AkunNullableScalarRelationFilter, AkunWhereInput> | null
    supplier?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
    permintaan_pembelian?: XOR<PermintaanPembelianNullableScalarRelationFilter, PermintaanPembelianWhereInput> | null
    buku_besar?: BukuBesarListRelationFilter
    jurnal?: JurnalListRelationFilter
    pembayaran?: PembayaranListRelationFilter
    penerimaan_barang?: PenerimaanBarangListRelationFilter
    faktur?: FakturListRelationFilter
  }

  export type PesananPembelianOrderByWithRelationInput = {
    id?: SortOrder
    id_akun?: SortOrderInput | SortOrder
    id_supplier?: SortOrderInput | SortOrder
    id_permintaan_pembelian?: SortOrderInput | SortOrder
    invoice?: SortOrder
    nama_pesanan?: SortOrder
    total?: SortOrder
    tipe_pembayaran?: SortOrder
    nominal_pembayaran?: SortOrder
    tanggal_jatuh_tempo?: SortOrder
    created_at?: SortOrder
    akun?: AkunOrderByWithRelationInput
    supplier?: SupplierOrderByWithRelationInput
    permintaan_pembelian?: PermintaanPembelianOrderByWithRelationInput
    buku_besar?: BukuBesarOrderByRelationAggregateInput
    jurnal?: JurnalOrderByRelationAggregateInput
    pembayaran?: PembayaranOrderByRelationAggregateInput
    penerimaan_barang?: PenerimaanBarangOrderByRelationAggregateInput
    faktur?: FakturOrderByRelationAggregateInput
  }

  export type PesananPembelianWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PesananPembelianWhereInput | PesananPembelianWhereInput[]
    OR?: PesananPembelianWhereInput[]
    NOT?: PesananPembelianWhereInput | PesananPembelianWhereInput[]
    id_akun?: StringNullableFilter<"PesananPembelian"> | string | null
    id_supplier?: StringNullableFilter<"PesananPembelian"> | string | null
    id_permintaan_pembelian?: StringNullableFilter<"PesananPembelian"> | string | null
    invoice?: StringFilter<"PesananPembelian"> | string
    nama_pesanan?: StringFilter<"PesananPembelian"> | string
    total?: IntFilter<"PesananPembelian"> | number
    tipe_pembayaran?: EnumTipePembayaranFilter<"PesananPembelian"> | $Enums.TipePembayaran
    nominal_pembayaran?: IntFilter<"PesananPembelian"> | number
    tanggal_jatuh_tempo?: DateTimeFilter<"PesananPembelian"> | Date | string
    created_at?: DateTimeFilter<"PesananPembelian"> | Date | string
    akun?: XOR<AkunNullableScalarRelationFilter, AkunWhereInput> | null
    supplier?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
    permintaan_pembelian?: XOR<PermintaanPembelianNullableScalarRelationFilter, PermintaanPembelianWhereInput> | null
    buku_besar?: BukuBesarListRelationFilter
    jurnal?: JurnalListRelationFilter
    pembayaran?: PembayaranListRelationFilter
    penerimaan_barang?: PenerimaanBarangListRelationFilter
    faktur?: FakturListRelationFilter
  }, "id">

  export type PesananPembelianOrderByWithAggregationInput = {
    id?: SortOrder
    id_akun?: SortOrderInput | SortOrder
    id_supplier?: SortOrderInput | SortOrder
    id_permintaan_pembelian?: SortOrderInput | SortOrder
    invoice?: SortOrder
    nama_pesanan?: SortOrder
    total?: SortOrder
    tipe_pembayaran?: SortOrder
    nominal_pembayaran?: SortOrder
    tanggal_jatuh_tempo?: SortOrder
    created_at?: SortOrder
    _count?: PesananPembelianCountOrderByAggregateInput
    _avg?: PesananPembelianAvgOrderByAggregateInput
    _max?: PesananPembelianMaxOrderByAggregateInput
    _min?: PesananPembelianMinOrderByAggregateInput
    _sum?: PesananPembelianSumOrderByAggregateInput
  }

  export type PesananPembelianScalarWhereWithAggregatesInput = {
    AND?: PesananPembelianScalarWhereWithAggregatesInput | PesananPembelianScalarWhereWithAggregatesInput[]
    OR?: PesananPembelianScalarWhereWithAggregatesInput[]
    NOT?: PesananPembelianScalarWhereWithAggregatesInput | PesananPembelianScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PesananPembelian"> | string
    id_akun?: StringNullableWithAggregatesFilter<"PesananPembelian"> | string | null
    id_supplier?: StringNullableWithAggregatesFilter<"PesananPembelian"> | string | null
    id_permintaan_pembelian?: StringNullableWithAggregatesFilter<"PesananPembelian"> | string | null
    invoice?: StringWithAggregatesFilter<"PesananPembelian"> | string
    nama_pesanan?: StringWithAggregatesFilter<"PesananPembelian"> | string
    total?: IntWithAggregatesFilter<"PesananPembelian"> | number
    tipe_pembayaran?: EnumTipePembayaranWithAggregatesFilter<"PesananPembelian"> | $Enums.TipePembayaran
    nominal_pembayaran?: IntWithAggregatesFilter<"PesananPembelian"> | number
    tanggal_jatuh_tempo?: DateTimeWithAggregatesFilter<"PesananPembelian"> | Date | string
    created_at?: DateTimeWithAggregatesFilter<"PesananPembelian"> | Date | string
  }

  export type PenerimaanBarangWhereInput = {
    AND?: PenerimaanBarangWhereInput | PenerimaanBarangWhereInput[]
    OR?: PenerimaanBarangWhereInput[]
    NOT?: PenerimaanBarangWhereInput | PenerimaanBarangWhereInput[]
    id?: StringFilter<"PenerimaanBarang"> | string
    id_pesanan_pembelian?: StringNullableFilter<"PenerimaanBarang"> | string | null
    tanggal_penerimaan?: DateTimeFilter<"PenerimaanBarang"> | Date | string
    invoice_no?: StringFilter<"PenerimaanBarang"> | string
    nama_produk?: StringFilter<"PenerimaanBarang"> | string
    kuantitas?: IntFilter<"PenerimaanBarang"> | number
    status_pembayaran?: EnumTipePembayaranFilter<"PenerimaanBarang"> | $Enums.TipePembayaran
    created_at?: DateTimeFilter<"PenerimaanBarang"> | Date | string
    pesanan_pembelian?: XOR<PesananPembelianNullableScalarRelationFilter, PesananPembelianWhereInput> | null
    faktur?: FakturListRelationFilter
  }

  export type PenerimaanBarangOrderByWithRelationInput = {
    id?: SortOrder
    id_pesanan_pembelian?: SortOrderInput | SortOrder
    tanggal_penerimaan?: SortOrder
    invoice_no?: SortOrder
    nama_produk?: SortOrder
    kuantitas?: SortOrder
    status_pembayaran?: SortOrder
    created_at?: SortOrder
    pesanan_pembelian?: PesananPembelianOrderByWithRelationInput
    faktur?: FakturOrderByRelationAggregateInput
  }

  export type PenerimaanBarangWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PenerimaanBarangWhereInput | PenerimaanBarangWhereInput[]
    OR?: PenerimaanBarangWhereInput[]
    NOT?: PenerimaanBarangWhereInput | PenerimaanBarangWhereInput[]
    id_pesanan_pembelian?: StringNullableFilter<"PenerimaanBarang"> | string | null
    tanggal_penerimaan?: DateTimeFilter<"PenerimaanBarang"> | Date | string
    invoice_no?: StringFilter<"PenerimaanBarang"> | string
    nama_produk?: StringFilter<"PenerimaanBarang"> | string
    kuantitas?: IntFilter<"PenerimaanBarang"> | number
    status_pembayaran?: EnumTipePembayaranFilter<"PenerimaanBarang"> | $Enums.TipePembayaran
    created_at?: DateTimeFilter<"PenerimaanBarang"> | Date | string
    pesanan_pembelian?: XOR<PesananPembelianNullableScalarRelationFilter, PesananPembelianWhereInput> | null
    faktur?: FakturListRelationFilter
  }, "id">

  export type PenerimaanBarangOrderByWithAggregationInput = {
    id?: SortOrder
    id_pesanan_pembelian?: SortOrderInput | SortOrder
    tanggal_penerimaan?: SortOrder
    invoice_no?: SortOrder
    nama_produk?: SortOrder
    kuantitas?: SortOrder
    status_pembayaran?: SortOrder
    created_at?: SortOrder
    _count?: PenerimaanBarangCountOrderByAggregateInput
    _avg?: PenerimaanBarangAvgOrderByAggregateInput
    _max?: PenerimaanBarangMaxOrderByAggregateInput
    _min?: PenerimaanBarangMinOrderByAggregateInput
    _sum?: PenerimaanBarangSumOrderByAggregateInput
  }

  export type PenerimaanBarangScalarWhereWithAggregatesInput = {
    AND?: PenerimaanBarangScalarWhereWithAggregatesInput | PenerimaanBarangScalarWhereWithAggregatesInput[]
    OR?: PenerimaanBarangScalarWhereWithAggregatesInput[]
    NOT?: PenerimaanBarangScalarWhereWithAggregatesInput | PenerimaanBarangScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PenerimaanBarang"> | string
    id_pesanan_pembelian?: StringNullableWithAggregatesFilter<"PenerimaanBarang"> | string | null
    tanggal_penerimaan?: DateTimeWithAggregatesFilter<"PenerimaanBarang"> | Date | string
    invoice_no?: StringWithAggregatesFilter<"PenerimaanBarang"> | string
    nama_produk?: StringWithAggregatesFilter<"PenerimaanBarang"> | string
    kuantitas?: IntWithAggregatesFilter<"PenerimaanBarang"> | number
    status_pembayaran?: EnumTipePembayaranWithAggregatesFilter<"PenerimaanBarang"> | $Enums.TipePembayaran
    created_at?: DateTimeWithAggregatesFilter<"PenerimaanBarang"> | Date | string
  }

  export type FakturWhereInput = {
    AND?: FakturWhereInput | FakturWhereInput[]
    OR?: FakturWhereInput[]
    NOT?: FakturWhereInput | FakturWhereInput[]
    id?: StringFilter<"Faktur"> | string
    nomor_faktur?: StringFilter<"Faktur"> | string
    id_pesanan_pembelian?: StringNullableFilter<"Faktur"> | string | null
    id_penerimaan_barang?: StringNullableFilter<"Faktur"> | string | null
    id_supplier?: StringNullableFilter<"Faktur"> | string | null
    total_tagihan?: FloatFilter<"Faktur"> | number
    status_faktur?: EnumStatusFakturFilter<"Faktur"> | $Enums.StatusFaktur
    created_at?: DateTimeFilter<"Faktur"> | Date | string
    pesanan_pembelian?: XOR<PesananPembelianNullableScalarRelationFilter, PesananPembelianWhereInput> | null
    penerimaan_barang?: XOR<PenerimaanBarangNullableScalarRelationFilter, PenerimaanBarangWhereInput> | null
    supplier?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
    pembayaran?: PembayaranListRelationFilter
    jurnal?: JurnalListRelationFilter
    buku_besar?: BukuBesarListRelationFilter
  }

  export type FakturOrderByWithRelationInput = {
    id?: SortOrder
    nomor_faktur?: SortOrder
    id_pesanan_pembelian?: SortOrderInput | SortOrder
    id_penerimaan_barang?: SortOrderInput | SortOrder
    id_supplier?: SortOrderInput | SortOrder
    total_tagihan?: SortOrder
    status_faktur?: SortOrder
    created_at?: SortOrder
    pesanan_pembelian?: PesananPembelianOrderByWithRelationInput
    penerimaan_barang?: PenerimaanBarangOrderByWithRelationInput
    supplier?: SupplierOrderByWithRelationInput
    pembayaran?: PembayaranOrderByRelationAggregateInput
    jurnal?: JurnalOrderByRelationAggregateInput
    buku_besar?: BukuBesarOrderByRelationAggregateInput
  }

  export type FakturWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    nomor_faktur?: string
    AND?: FakturWhereInput | FakturWhereInput[]
    OR?: FakturWhereInput[]
    NOT?: FakturWhereInput | FakturWhereInput[]
    id_pesanan_pembelian?: StringNullableFilter<"Faktur"> | string | null
    id_penerimaan_barang?: StringNullableFilter<"Faktur"> | string | null
    id_supplier?: StringNullableFilter<"Faktur"> | string | null
    total_tagihan?: FloatFilter<"Faktur"> | number
    status_faktur?: EnumStatusFakturFilter<"Faktur"> | $Enums.StatusFaktur
    created_at?: DateTimeFilter<"Faktur"> | Date | string
    pesanan_pembelian?: XOR<PesananPembelianNullableScalarRelationFilter, PesananPembelianWhereInput> | null
    penerimaan_barang?: XOR<PenerimaanBarangNullableScalarRelationFilter, PenerimaanBarangWhereInput> | null
    supplier?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
    pembayaran?: PembayaranListRelationFilter
    jurnal?: JurnalListRelationFilter
    buku_besar?: BukuBesarListRelationFilter
  }, "id" | "nomor_faktur">

  export type FakturOrderByWithAggregationInput = {
    id?: SortOrder
    nomor_faktur?: SortOrder
    id_pesanan_pembelian?: SortOrderInput | SortOrder
    id_penerimaan_barang?: SortOrderInput | SortOrder
    id_supplier?: SortOrderInput | SortOrder
    total_tagihan?: SortOrder
    status_faktur?: SortOrder
    created_at?: SortOrder
    _count?: FakturCountOrderByAggregateInput
    _avg?: FakturAvgOrderByAggregateInput
    _max?: FakturMaxOrderByAggregateInput
    _min?: FakturMinOrderByAggregateInput
    _sum?: FakturSumOrderByAggregateInput
  }

  export type FakturScalarWhereWithAggregatesInput = {
    AND?: FakturScalarWhereWithAggregatesInput | FakturScalarWhereWithAggregatesInput[]
    OR?: FakturScalarWhereWithAggregatesInput[]
    NOT?: FakturScalarWhereWithAggregatesInput | FakturScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Faktur"> | string
    nomor_faktur?: StringWithAggregatesFilter<"Faktur"> | string
    id_pesanan_pembelian?: StringNullableWithAggregatesFilter<"Faktur"> | string | null
    id_penerimaan_barang?: StringNullableWithAggregatesFilter<"Faktur"> | string | null
    id_supplier?: StringNullableWithAggregatesFilter<"Faktur"> | string | null
    total_tagihan?: FloatWithAggregatesFilter<"Faktur"> | number
    status_faktur?: EnumStatusFakturWithAggregatesFilter<"Faktur"> | $Enums.StatusFaktur
    created_at?: DateTimeWithAggregatesFilter<"Faktur"> | Date | string
  }

  export type PembayaranWhereInput = {
    AND?: PembayaranWhereInput | PembayaranWhereInput[]
    OR?: PembayaranWhereInput[]
    NOT?: PembayaranWhereInput | PembayaranWhereInput[]
    id?: StringFilter<"Pembayaran"> | string
    id_pesanan_pembelian?: StringNullableFilter<"Pembayaran"> | string | null
    id_faktur?: StringNullableFilter<"Pembayaran"> | string | null
    id_supplier?: StringNullableFilter<"Pembayaran"> | string | null
    invoice_pembayaran_hutang?: StringFilter<"Pembayaran"> | string
    nama_pembayaran_hutang?: StringFilter<"Pembayaran"> | string
    nominal_pembayaran_hutang?: FloatFilter<"Pembayaran"> | number
    created_at?: DateTimeFilter<"Pembayaran"> | Date | string
    pesanan_pembelian?: XOR<PesananPembelianNullableScalarRelationFilter, PesananPembelianWhereInput> | null
    faktur?: XOR<FakturNullableScalarRelationFilter, FakturWhereInput> | null
    supplier?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
  }

  export type PembayaranOrderByWithRelationInput = {
    id?: SortOrder
    id_pesanan_pembelian?: SortOrderInput | SortOrder
    id_faktur?: SortOrderInput | SortOrder
    id_supplier?: SortOrderInput | SortOrder
    invoice_pembayaran_hutang?: SortOrder
    nama_pembayaran_hutang?: SortOrder
    nominal_pembayaran_hutang?: SortOrder
    created_at?: SortOrder
    pesanan_pembelian?: PesananPembelianOrderByWithRelationInput
    faktur?: FakturOrderByWithRelationInput
    supplier?: SupplierOrderByWithRelationInput
  }

  export type PembayaranWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PembayaranWhereInput | PembayaranWhereInput[]
    OR?: PembayaranWhereInput[]
    NOT?: PembayaranWhereInput | PembayaranWhereInput[]
    id_pesanan_pembelian?: StringNullableFilter<"Pembayaran"> | string | null
    id_faktur?: StringNullableFilter<"Pembayaran"> | string | null
    id_supplier?: StringNullableFilter<"Pembayaran"> | string | null
    invoice_pembayaran_hutang?: StringFilter<"Pembayaran"> | string
    nama_pembayaran_hutang?: StringFilter<"Pembayaran"> | string
    nominal_pembayaran_hutang?: FloatFilter<"Pembayaran"> | number
    created_at?: DateTimeFilter<"Pembayaran"> | Date | string
    pesanan_pembelian?: XOR<PesananPembelianNullableScalarRelationFilter, PesananPembelianWhereInput> | null
    faktur?: XOR<FakturNullableScalarRelationFilter, FakturWhereInput> | null
    supplier?: XOR<SupplierNullableScalarRelationFilter, SupplierWhereInput> | null
  }, "id">

  export type PembayaranOrderByWithAggregationInput = {
    id?: SortOrder
    id_pesanan_pembelian?: SortOrderInput | SortOrder
    id_faktur?: SortOrderInput | SortOrder
    id_supplier?: SortOrderInput | SortOrder
    invoice_pembayaran_hutang?: SortOrder
    nama_pembayaran_hutang?: SortOrder
    nominal_pembayaran_hutang?: SortOrder
    created_at?: SortOrder
    _count?: PembayaranCountOrderByAggregateInput
    _avg?: PembayaranAvgOrderByAggregateInput
    _max?: PembayaranMaxOrderByAggregateInput
    _min?: PembayaranMinOrderByAggregateInput
    _sum?: PembayaranSumOrderByAggregateInput
  }

  export type PembayaranScalarWhereWithAggregatesInput = {
    AND?: PembayaranScalarWhereWithAggregatesInput | PembayaranScalarWhereWithAggregatesInput[]
    OR?: PembayaranScalarWhereWithAggregatesInput[]
    NOT?: PembayaranScalarWhereWithAggregatesInput | PembayaranScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Pembayaran"> | string
    id_pesanan_pembelian?: StringNullableWithAggregatesFilter<"Pembayaran"> | string | null
    id_faktur?: StringNullableWithAggregatesFilter<"Pembayaran"> | string | null
    id_supplier?: StringNullableWithAggregatesFilter<"Pembayaran"> | string | null
    invoice_pembayaran_hutang?: StringWithAggregatesFilter<"Pembayaran"> | string
    nama_pembayaran_hutang?: StringWithAggregatesFilter<"Pembayaran"> | string
    nominal_pembayaran_hutang?: FloatWithAggregatesFilter<"Pembayaran"> | number
    created_at?: DateTimeWithAggregatesFilter<"Pembayaran"> | Date | string
  }

  export type ActivityLogWhereInput = {
    AND?: ActivityLogWhereInput | ActivityLogWhereInput[]
    OR?: ActivityLogWhereInput[]
    NOT?: ActivityLogWhereInput | ActivityLogWhereInput[]
    id?: StringFilter<"ActivityLog"> | string
    module?: StringFilter<"ActivityLog"> | string
    reference_id?: StringFilter<"ActivityLog"> | string
    action?: EnumLogActionFilter<"ActivityLog"> | $Enums.LogAction
    description?: StringNullableFilter<"ActivityLog"> | string | null
    created_by?: StringFilter<"ActivityLog"> | string
    created_at?: DateTimeFilter<"ActivityLog"> | Date | string
  }

  export type ActivityLogOrderByWithRelationInput = {
    id?: SortOrder
    module?: SortOrder
    reference_id?: SortOrder
    action?: SortOrder
    description?: SortOrderInput | SortOrder
    created_by?: SortOrder
    created_at?: SortOrder
  }

  export type ActivityLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ActivityLogWhereInput | ActivityLogWhereInput[]
    OR?: ActivityLogWhereInput[]
    NOT?: ActivityLogWhereInput | ActivityLogWhereInput[]
    module?: StringFilter<"ActivityLog"> | string
    reference_id?: StringFilter<"ActivityLog"> | string
    action?: EnumLogActionFilter<"ActivityLog"> | $Enums.LogAction
    description?: StringNullableFilter<"ActivityLog"> | string | null
    created_by?: StringFilter<"ActivityLog"> | string
    created_at?: DateTimeFilter<"ActivityLog"> | Date | string
  }, "id">

  export type ActivityLogOrderByWithAggregationInput = {
    id?: SortOrder
    module?: SortOrder
    reference_id?: SortOrder
    action?: SortOrder
    description?: SortOrderInput | SortOrder
    created_by?: SortOrder
    created_at?: SortOrder
    _count?: ActivityLogCountOrderByAggregateInput
    _max?: ActivityLogMaxOrderByAggregateInput
    _min?: ActivityLogMinOrderByAggregateInput
  }

  export type ActivityLogScalarWhereWithAggregatesInput = {
    AND?: ActivityLogScalarWhereWithAggregatesInput | ActivityLogScalarWhereWithAggregatesInput[]
    OR?: ActivityLogScalarWhereWithAggregatesInput[]
    NOT?: ActivityLogScalarWhereWithAggregatesInput | ActivityLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ActivityLog"> | string
    module?: StringWithAggregatesFilter<"ActivityLog"> | string
    reference_id?: StringWithAggregatesFilter<"ActivityLog"> | string
    action?: EnumLogActionWithAggregatesFilter<"ActivityLog"> | $Enums.LogAction
    description?: StringNullableWithAggregatesFilter<"ActivityLog"> | string | null
    created_by?: StringWithAggregatesFilter<"ActivityLog"> | string
    created_at?: DateTimeWithAggregatesFilter<"ActivityLog"> | Date | string
  }

  export type RoleCreateInput = {
    id?: string
    name: string
    created_at?: Date | string
    users?: UserCreateNestedManyWithoutRoleInput
  }

  export type RoleUncheckedCreateInput = {
    id?: string
    name: string
    created_at?: Date | string
    users?: UserUncheckedCreateNestedManyWithoutRoleInput
  }

  export type RoleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUpdateManyWithoutRoleNestedInput
  }

  export type RoleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type RoleCreateManyInput = {
    id?: string
    name: string
    created_at?: Date | string
  }

  export type RoleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    id?: string
    name: string
    email: string
    password: string
    created_at?: Date | string
    role?: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name: string
    email: string
    password: string
    id_role?: string | null
    created_at?: Date | string
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: RoleUpdateOneWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    id_role?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyInput = {
    id?: string
    name: string
    email: string
    password: string
    id_role?: string | null
    created_at?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    id_role?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AkunCreateInput = {
    id?: string
    kode: string
    nama: string
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besar?: BukuBesarCreateNestedManyWithoutAkunInput
    jurnal?: JurnalCreateNestedManyWithoutAkunInput
    pesanan_pembelian?: PesananPembelianCreateNestedManyWithoutAkunInput
  }

  export type AkunUncheckedCreateInput = {
    id?: string
    kode: string
    nama: string
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutAkunInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutAkunInput
    pesanan_pembelian?: PesananPembelianUncheckedCreateNestedManyWithoutAkunInput
  }

  export type AkunUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    total?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besar?: BukuBesarUpdateManyWithoutAkunNestedInput
    jurnal?: JurnalUpdateManyWithoutAkunNestedInput
    pesanan_pembelian?: PesananPembelianUpdateManyWithoutAkunNestedInput
  }

  export type AkunUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    total?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutAkunNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutAkunNestedInput
    pesanan_pembelian?: PesananPembelianUncheckedUpdateManyWithoutAkunNestedInput
  }

  export type AkunCreateManyInput = {
    id?: string
    kode: string
    nama: string
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type AkunUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    total?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type AkunUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    total?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type JurnalCreateInput = {
    id?: string
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutJurnalInput
    suppliers?: SupplierCreateNestedOneWithoutJurnalsInput
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutJurnalInput
    faktur?: FakturCreateNestedOneWithoutJurnalInput
  }

  export type JurnalUncheckedCreateInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
  }

  export type JurnalUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutJurnalNestedInput
    suppliers?: SupplierUpdateOneWithoutJurnalsNestedInput
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutJurnalNestedInput
    faktur?: FakturUpdateOneWithoutJurnalNestedInput
  }

  export type JurnalUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JurnalCreateManyInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
  }

  export type JurnalUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JurnalUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarCreateInput = {
    id?: string
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutBuku_besarInput
    suppliers?: SupplierCreateNestedOneWithoutBuku_besarsInput
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutBuku_besarInput
    faktur?: FakturCreateNestedOneWithoutBuku_besarInput
  }

  export type BukuBesarUncheckedCreateInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
  }

  export type BukuBesarUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutBuku_besarNestedInput
    suppliers?: SupplierUpdateOneWithoutBuku_besarsNestedInput
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutBuku_besarNestedInput
    faktur?: FakturUpdateOneWithoutBuku_besarNestedInput
  }

  export type BukuBesarUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarCreateManyInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
  }

  export type BukuBesarUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SupplierCreateInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarCreateNestedManyWithoutSuppliersInput
    jurnals?: JurnalCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianCreateNestedManyWithoutSupplierInput
    permintaanPembelian?: PermintaanPembelianCreateNestedManyWithoutSupplierInput
    faktur?: FakturCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranCreateNestedManyWithoutSupplierInput
  }

  export type SupplierUncheckedCreateInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarUncheckedCreateNestedManyWithoutSuppliersInput
    jurnals?: JurnalUncheckedCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianUncheckedCreateNestedManyWithoutSupplierInput
    permintaanPembelian?: PermintaanPembelianUncheckedCreateNestedManyWithoutSupplierInput
    faktur?: FakturUncheckedCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutSupplierInput
  }

  export type SupplierUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUpdateManyWithoutSuppliersNestedInput
    jurnals?: JurnalUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUpdateManyWithoutSupplierNestedInput
    permintaanPembelian?: PermintaanPembelianUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUpdateManyWithoutSupplierNestedInput
  }

  export type SupplierUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUncheckedUpdateManyWithoutSuppliersNestedInput
    jurnals?: JurnalUncheckedUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    permintaanPembelian?: PermintaanPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutSupplierNestedInput
  }

  export type SupplierCreateManyInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type SupplierUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SupplierUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PermintaanPembelianCreateInput = {
    id?: string
    nama_produk: string
    harga: number
    qty: number
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    pesanan_pembelian?: PesananPembelianCreateNestedManyWithoutPermintaan_pembelianInput
    supplier?: SupplierCreateNestedOneWithoutPermintaanPembelianInput
  }

  export type PermintaanPembelianUncheckedCreateInput = {
    id?: string
    nama_produk: string
    harga: number
    qty: number
    total: number
    id_supplier?: string | null
    created_at?: Date | string
    deleted_at?: Date | string | null
    pesanan_pembelian?: PesananPembelianUncheckedCreateNestedManyWithoutPermintaan_pembelianInput
  }

  export type PermintaanPembelianUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    qty?: IntFieldUpdateOperationsInput | number
    total?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pesanan_pembelian?: PesananPembelianUpdateManyWithoutPermintaan_pembelianNestedInput
    supplier?: SupplierUpdateOneWithoutPermintaanPembelianNestedInput
  }

  export type PermintaanPembelianUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    qty?: IntFieldUpdateOperationsInput | number
    total?: IntFieldUpdateOperationsInput | number
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pesanan_pembelian?: PesananPembelianUncheckedUpdateManyWithoutPermintaan_pembelianNestedInput
  }

  export type PermintaanPembelianCreateManyInput = {
    id?: string
    nama_produk: string
    harga: number
    qty: number
    total: number
    id_supplier?: string | null
    created_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type PermintaanPembelianUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    qty?: IntFieldUpdateOperationsInput | number
    total?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PermintaanPembelianUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    qty?: IntFieldUpdateOperationsInput | number
    total?: IntFieldUpdateOperationsInput | number
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PesananPembelianCreateInput = {
    id?: string
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutPesanan_pembelianInput
    supplier?: SupplierCreateNestedOneWithoutPesanan_pembelianInput
    permintaan_pembelian?: PermintaanPembelianCreateNestedOneWithoutPesanan_pembelianInput
    buku_besar?: BukuBesarCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianUncheckedCreateInput = {
    id?: string
    id_akun?: string | null
    id_supplier?: string | null
    id_permintaan_pembelian?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturUncheckedCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutPesanan_pembelianNestedInput
    supplier?: SupplierUpdateOneWithoutPesanan_pembelianNestedInput
    permintaan_pembelian?: PermintaanPembelianUpdateOneWithoutPesanan_pembelianNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    id_permintaan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianCreateManyInput = {
    id?: string
    id_akun?: string | null
    id_supplier?: string | null
    id_permintaan_pembelian?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
  }

  export type PesananPembelianUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PesananPembelianUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    id_permintaan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PenerimaanBarangCreateInput = {
    id?: string
    tanggal_penerimaan: Date | string
    invoice_no: string
    nama_produk: string
    kuantitas: number
    status_pembayaran: $Enums.TipePembayaran
    created_at?: Date | string
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutPenerimaan_barangInput
    faktur?: FakturCreateNestedManyWithoutPenerimaan_barangInput
  }

  export type PenerimaanBarangUncheckedCreateInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    tanggal_penerimaan: Date | string
    invoice_no: string
    nama_produk: string
    kuantitas: number
    status_pembayaran: $Enums.TipePembayaran
    created_at?: Date | string
    faktur?: FakturUncheckedCreateNestedManyWithoutPenerimaan_barangInput
  }

  export type PenerimaanBarangUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tanggal_penerimaan?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice_no?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    kuantitas?: IntFieldUpdateOperationsInput | number
    status_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutPenerimaan_barangNestedInput
    faktur?: FakturUpdateManyWithoutPenerimaan_barangNestedInput
  }

  export type PenerimaanBarangUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_penerimaan?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice_no?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    kuantitas?: IntFieldUpdateOperationsInput | number
    status_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    faktur?: FakturUncheckedUpdateManyWithoutPenerimaan_barangNestedInput
  }

  export type PenerimaanBarangCreateManyInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    tanggal_penerimaan: Date | string
    invoice_no: string
    nama_produk: string
    kuantitas: number
    status_pembayaran: $Enums.TipePembayaran
    created_at?: Date | string
  }

  export type PenerimaanBarangUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tanggal_penerimaan?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice_no?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    kuantitas?: IntFieldUpdateOperationsInput | number
    status_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PenerimaanBarangUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_penerimaan?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice_no?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    kuantitas?: IntFieldUpdateOperationsInput | number
    status_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FakturCreateInput = {
    id?: string
    nomor_faktur: string
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutFakturInput
    penerimaan_barang?: PenerimaanBarangCreateNestedOneWithoutFakturInput
    supplier?: SupplierCreateNestedOneWithoutFakturInput
    pembayaran?: PembayaranCreateNestedManyWithoutFakturInput
    jurnal?: JurnalCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarCreateNestedManyWithoutFakturInput
  }

  export type FakturUncheckedCreateInput = {
    id?: string
    nomor_faktur: string
    id_pesanan_pembelian?: string | null
    id_penerimaan_barang?: string | null
    id_supplier?: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutFakturInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutFakturInput
  }

  export type FakturUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutFakturNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateOneWithoutFakturNestedInput
    supplier?: SupplierUpdateOneWithoutFakturNestedInput
    pembayaran?: PembayaranUpdateManyWithoutFakturNestedInput
    jurnal?: JurnalUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutFakturNestedInput
  }

  export type FakturUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_penerimaan_barang?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pembayaran?: PembayaranUncheckedUpdateManyWithoutFakturNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutFakturNestedInput
  }

  export type FakturCreateManyInput = {
    id?: string
    nomor_faktur: string
    id_pesanan_pembelian?: string | null
    id_penerimaan_barang?: string | null
    id_supplier?: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
  }

  export type FakturUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FakturUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_penerimaan_barang?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PembayaranCreateInput = {
    id?: string
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutPembayaranInput
    faktur?: FakturCreateNestedOneWithoutPembayaranInput
    supplier?: SupplierCreateNestedOneWithoutPembayaranInput
  }

  export type PembayaranUncheckedCreateInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    id_faktur?: string | null
    id_supplier?: string | null
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
  }

  export type PembayaranUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutPembayaranNestedInput
    faktur?: FakturUpdateOneWithoutPembayaranNestedInput
    supplier?: SupplierUpdateOneWithoutPembayaranNestedInput
  }

  export type PembayaranUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PembayaranCreateManyInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    id_faktur?: string | null
    id_supplier?: string | null
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
  }

  export type PembayaranUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PembayaranUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogCreateInput = {
    id?: string
    module: string
    reference_id: string
    action: $Enums.LogAction
    description?: string | null
    created_by: string
    created_at?: Date | string
  }

  export type ActivityLogUncheckedCreateInput = {
    id?: string
    module: string
    reference_id: string
    action: $Enums.LogAction
    description?: string | null
    created_by: string
    created_at?: Date | string
  }

  export type ActivityLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    reference_id?: StringFieldUpdateOperationsInput | string
    action?: EnumLogActionFieldUpdateOperationsInput | $Enums.LogAction
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_by?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    reference_id?: StringFieldUpdateOperationsInput | string
    action?: EnumLogActionFieldUpdateOperationsInput | $Enums.LogAction
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_by?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogCreateManyInput = {
    id?: string
    module: string
    reference_id: string
    action: $Enums.LogAction
    description?: string | null
    created_by: string
    created_at?: Date | string
  }

  export type ActivityLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    reference_id?: StringFieldUpdateOperationsInput | string
    action?: EnumLogActionFieldUpdateOperationsInput | $Enums.LogAction
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_by?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    reference_id?: StringFieldUpdateOperationsInput | string
    action?: EnumLogActionFieldUpdateOperationsInput | $Enums.LogAction
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_by?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RoleCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    created_at?: SortOrder
  }

  export type RoleMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    created_at?: SortOrder
  }

  export type RoleMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    created_at?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type RoleNullableScalarRelationFilter = {
    is?: RoleWhereInput | null
    isNot?: RoleWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    id_role?: SortOrder
    created_at?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    id_role?: SortOrder
    created_at?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    id_role?: SortOrder
    created_at?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type BukuBesarListRelationFilter = {
    every?: BukuBesarWhereInput
    some?: BukuBesarWhereInput
    none?: BukuBesarWhereInput
  }

  export type JurnalListRelationFilter = {
    every?: JurnalWhereInput
    some?: JurnalWhereInput
    none?: JurnalWhereInput
  }

  export type PesananPembelianListRelationFilter = {
    every?: PesananPembelianWhereInput
    some?: PesananPembelianWhereInput
    none?: PesananPembelianWhereInput
  }

  export type BukuBesarOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type JurnalOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PesananPembelianOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AkunCountOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    total?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type AkunAvgOrderByAggregateInput = {
    total?: SortOrder
  }

  export type AkunMaxOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    total?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type AkunMinOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    total?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type AkunSumOrderByAggregateInput = {
    total?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type AkunNullableScalarRelationFilter = {
    is?: AkunWhereInput | null
    isNot?: AkunWhereInput | null
  }

  export type SupplierNullableScalarRelationFilter = {
    is?: SupplierWhereInput | null
    isNot?: SupplierWhereInput | null
  }

  export type PesananPembelianNullableScalarRelationFilter = {
    is?: PesananPembelianWhereInput | null
    isNot?: PesananPembelianWhereInput | null
  }

  export type FakturNullableScalarRelationFilter = {
    is?: FakturWhereInput | null
    isNot?: FakturWhereInput | null
  }

  export type JurnalCountOrderByAggregateInput = {
    id?: SortOrder
    id_akun?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_hutang?: SortOrder
    id_faktur?: SortOrder
    nama_jurnal_umum?: SortOrder
    debet?: SortOrder
    kredit?: SortOrder
    created_at?: SortOrder
  }

  export type JurnalAvgOrderByAggregateInput = {
    debet?: SortOrder
    kredit?: SortOrder
  }

  export type JurnalMaxOrderByAggregateInput = {
    id?: SortOrder
    id_akun?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_hutang?: SortOrder
    id_faktur?: SortOrder
    nama_jurnal_umum?: SortOrder
    debet?: SortOrder
    kredit?: SortOrder
    created_at?: SortOrder
  }

  export type JurnalMinOrderByAggregateInput = {
    id?: SortOrder
    id_akun?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_hutang?: SortOrder
    id_faktur?: SortOrder
    nama_jurnal_umum?: SortOrder
    debet?: SortOrder
    kredit?: SortOrder
    created_at?: SortOrder
  }

  export type JurnalSumOrderByAggregateInput = {
    debet?: SortOrder
    kredit?: SortOrder
  }

  export type BukuBesarCountOrderByAggregateInput = {
    id?: SortOrder
    id_akun?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_hutang?: SortOrder
    id_faktur?: SortOrder
    nama_buku_besar?: SortOrder
    debet?: SortOrder
    kredit?: SortOrder
    saldo?: SortOrder
    created_at?: SortOrder
  }

  export type BukuBesarAvgOrderByAggregateInput = {
    debet?: SortOrder
    kredit?: SortOrder
    saldo?: SortOrder
  }

  export type BukuBesarMaxOrderByAggregateInput = {
    id?: SortOrder
    id_akun?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_hutang?: SortOrder
    id_faktur?: SortOrder
    nama_buku_besar?: SortOrder
    debet?: SortOrder
    kredit?: SortOrder
    saldo?: SortOrder
    created_at?: SortOrder
  }

  export type BukuBesarMinOrderByAggregateInput = {
    id?: SortOrder
    id_akun?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_hutang?: SortOrder
    id_faktur?: SortOrder
    nama_buku_besar?: SortOrder
    debet?: SortOrder
    kredit?: SortOrder
    saldo?: SortOrder
    created_at?: SortOrder
  }

  export type BukuBesarSumOrderByAggregateInput = {
    debet?: SortOrder
    kredit?: SortOrder
    saldo?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type PermintaanPembelianListRelationFilter = {
    every?: PermintaanPembelianWhereInput
    some?: PermintaanPembelianWhereInput
    none?: PermintaanPembelianWhereInput
  }

  export type FakturListRelationFilter = {
    every?: FakturWhereInput
    some?: FakturWhereInput
    none?: FakturWhereInput
  }

  export type PembayaranListRelationFilter = {
    every?: PembayaranWhereInput
    some?: PembayaranWhereInput
    none?: PembayaranWhereInput
  }

  export type PermintaanPembelianOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FakturOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PembayaranOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SupplierCountOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    telp?: SortOrder
    saldo_hutang?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type SupplierAvgOrderByAggregateInput = {
    telp?: SortOrder
    saldo_hutang?: SortOrder
  }

  export type SupplierMaxOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    telp?: SortOrder
    saldo_hutang?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type SupplierMinOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    telp?: SortOrder
    saldo_hutang?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type SupplierSumOrderByAggregateInput = {
    telp?: SortOrder
    saldo_hutang?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type PermintaanPembelianCountOrderByAggregateInput = {
    id?: SortOrder
    nama_produk?: SortOrder
    harga?: SortOrder
    qty?: SortOrder
    total?: SortOrder
    id_supplier?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type PermintaanPembelianAvgOrderByAggregateInput = {
    harga?: SortOrder
    qty?: SortOrder
    total?: SortOrder
  }

  export type PermintaanPembelianMaxOrderByAggregateInput = {
    id?: SortOrder
    nama_produk?: SortOrder
    harga?: SortOrder
    qty?: SortOrder
    total?: SortOrder
    id_supplier?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type PermintaanPembelianMinOrderByAggregateInput = {
    id?: SortOrder
    nama_produk?: SortOrder
    harga?: SortOrder
    qty?: SortOrder
    total?: SortOrder
    id_supplier?: SortOrder
    created_at?: SortOrder
    deleted_at?: SortOrder
  }

  export type PermintaanPembelianSumOrderByAggregateInput = {
    harga?: SortOrder
    qty?: SortOrder
    total?: SortOrder
  }

  export type EnumTipePembayaranFilter<$PrismaModel = never> = {
    equals?: $Enums.TipePembayaran | EnumTipePembayaranFieldRefInput<$PrismaModel>
    in?: $Enums.TipePembayaran[] | ListEnumTipePembayaranFieldRefInput<$PrismaModel>
    notIn?: $Enums.TipePembayaran[] | ListEnumTipePembayaranFieldRefInput<$PrismaModel>
    not?: NestedEnumTipePembayaranFilter<$PrismaModel> | $Enums.TipePembayaran
  }

  export type PermintaanPembelianNullableScalarRelationFilter = {
    is?: PermintaanPembelianWhereInput | null
    isNot?: PermintaanPembelianWhereInput | null
  }

  export type PenerimaanBarangListRelationFilter = {
    every?: PenerimaanBarangWhereInput
    some?: PenerimaanBarangWhereInput
    none?: PenerimaanBarangWhereInput
  }

  export type PenerimaanBarangOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PesananPembelianCountOrderByAggregateInput = {
    id?: SortOrder
    id_akun?: SortOrder
    id_supplier?: SortOrder
    id_permintaan_pembelian?: SortOrder
    invoice?: SortOrder
    nama_pesanan?: SortOrder
    total?: SortOrder
    tipe_pembayaran?: SortOrder
    nominal_pembayaran?: SortOrder
    tanggal_jatuh_tempo?: SortOrder
    created_at?: SortOrder
  }

  export type PesananPembelianAvgOrderByAggregateInput = {
    total?: SortOrder
    nominal_pembayaran?: SortOrder
  }

  export type PesananPembelianMaxOrderByAggregateInput = {
    id?: SortOrder
    id_akun?: SortOrder
    id_supplier?: SortOrder
    id_permintaan_pembelian?: SortOrder
    invoice?: SortOrder
    nama_pesanan?: SortOrder
    total?: SortOrder
    tipe_pembayaran?: SortOrder
    nominal_pembayaran?: SortOrder
    tanggal_jatuh_tempo?: SortOrder
    created_at?: SortOrder
  }

  export type PesananPembelianMinOrderByAggregateInput = {
    id?: SortOrder
    id_akun?: SortOrder
    id_supplier?: SortOrder
    id_permintaan_pembelian?: SortOrder
    invoice?: SortOrder
    nama_pesanan?: SortOrder
    total?: SortOrder
    tipe_pembayaran?: SortOrder
    nominal_pembayaran?: SortOrder
    tanggal_jatuh_tempo?: SortOrder
    created_at?: SortOrder
  }

  export type PesananPembelianSumOrderByAggregateInput = {
    total?: SortOrder
    nominal_pembayaran?: SortOrder
  }

  export type EnumTipePembayaranWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TipePembayaran | EnumTipePembayaranFieldRefInput<$PrismaModel>
    in?: $Enums.TipePembayaran[] | ListEnumTipePembayaranFieldRefInput<$PrismaModel>
    notIn?: $Enums.TipePembayaran[] | ListEnumTipePembayaranFieldRefInput<$PrismaModel>
    not?: NestedEnumTipePembayaranWithAggregatesFilter<$PrismaModel> | $Enums.TipePembayaran
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTipePembayaranFilter<$PrismaModel>
    _max?: NestedEnumTipePembayaranFilter<$PrismaModel>
  }

  export type PenerimaanBarangCountOrderByAggregateInput = {
    id?: SortOrder
    id_pesanan_pembelian?: SortOrder
    tanggal_penerimaan?: SortOrder
    invoice_no?: SortOrder
    nama_produk?: SortOrder
    kuantitas?: SortOrder
    status_pembayaran?: SortOrder
    created_at?: SortOrder
  }

  export type PenerimaanBarangAvgOrderByAggregateInput = {
    kuantitas?: SortOrder
  }

  export type PenerimaanBarangMaxOrderByAggregateInput = {
    id?: SortOrder
    id_pesanan_pembelian?: SortOrder
    tanggal_penerimaan?: SortOrder
    invoice_no?: SortOrder
    nama_produk?: SortOrder
    kuantitas?: SortOrder
    status_pembayaran?: SortOrder
    created_at?: SortOrder
  }

  export type PenerimaanBarangMinOrderByAggregateInput = {
    id?: SortOrder
    id_pesanan_pembelian?: SortOrder
    tanggal_penerimaan?: SortOrder
    invoice_no?: SortOrder
    nama_produk?: SortOrder
    kuantitas?: SortOrder
    status_pembayaran?: SortOrder
    created_at?: SortOrder
  }

  export type PenerimaanBarangSumOrderByAggregateInput = {
    kuantitas?: SortOrder
  }

  export type EnumStatusFakturFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusFaktur | EnumStatusFakturFieldRefInput<$PrismaModel>
    in?: $Enums.StatusFaktur[] | ListEnumStatusFakturFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusFaktur[] | ListEnumStatusFakturFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFakturFilter<$PrismaModel> | $Enums.StatusFaktur
  }

  export type PenerimaanBarangNullableScalarRelationFilter = {
    is?: PenerimaanBarangWhereInput | null
    isNot?: PenerimaanBarangWhereInput | null
  }

  export type FakturCountOrderByAggregateInput = {
    id?: SortOrder
    nomor_faktur?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_penerimaan_barang?: SortOrder
    id_supplier?: SortOrder
    total_tagihan?: SortOrder
    status_faktur?: SortOrder
    created_at?: SortOrder
  }

  export type FakturAvgOrderByAggregateInput = {
    total_tagihan?: SortOrder
  }

  export type FakturMaxOrderByAggregateInput = {
    id?: SortOrder
    nomor_faktur?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_penerimaan_barang?: SortOrder
    id_supplier?: SortOrder
    total_tagihan?: SortOrder
    status_faktur?: SortOrder
    created_at?: SortOrder
  }

  export type FakturMinOrderByAggregateInput = {
    id?: SortOrder
    nomor_faktur?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_penerimaan_barang?: SortOrder
    id_supplier?: SortOrder
    total_tagihan?: SortOrder
    status_faktur?: SortOrder
    created_at?: SortOrder
  }

  export type FakturSumOrderByAggregateInput = {
    total_tagihan?: SortOrder
  }

  export type EnumStatusFakturWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusFaktur | EnumStatusFakturFieldRefInput<$PrismaModel>
    in?: $Enums.StatusFaktur[] | ListEnumStatusFakturFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusFaktur[] | ListEnumStatusFakturFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFakturWithAggregatesFilter<$PrismaModel> | $Enums.StatusFaktur
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusFakturFilter<$PrismaModel>
    _max?: NestedEnumStatusFakturFilter<$PrismaModel>
  }

  export type PembayaranCountOrderByAggregateInput = {
    id?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_faktur?: SortOrder
    id_supplier?: SortOrder
    invoice_pembayaran_hutang?: SortOrder
    nama_pembayaran_hutang?: SortOrder
    nominal_pembayaran_hutang?: SortOrder
    created_at?: SortOrder
  }

  export type PembayaranAvgOrderByAggregateInput = {
    nominal_pembayaran_hutang?: SortOrder
  }

  export type PembayaranMaxOrderByAggregateInput = {
    id?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_faktur?: SortOrder
    id_supplier?: SortOrder
    invoice_pembayaran_hutang?: SortOrder
    nama_pembayaran_hutang?: SortOrder
    nominal_pembayaran_hutang?: SortOrder
    created_at?: SortOrder
  }

  export type PembayaranMinOrderByAggregateInput = {
    id?: SortOrder
    id_pesanan_pembelian?: SortOrder
    id_faktur?: SortOrder
    id_supplier?: SortOrder
    invoice_pembayaran_hutang?: SortOrder
    nama_pembayaran_hutang?: SortOrder
    nominal_pembayaran_hutang?: SortOrder
    created_at?: SortOrder
  }

  export type PembayaranSumOrderByAggregateInput = {
    nominal_pembayaran_hutang?: SortOrder
  }

  export type EnumLogActionFilter<$PrismaModel = never> = {
    equals?: $Enums.LogAction | EnumLogActionFieldRefInput<$PrismaModel>
    in?: $Enums.LogAction[] | ListEnumLogActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.LogAction[] | ListEnumLogActionFieldRefInput<$PrismaModel>
    not?: NestedEnumLogActionFilter<$PrismaModel> | $Enums.LogAction
  }

  export type ActivityLogCountOrderByAggregateInput = {
    id?: SortOrder
    module?: SortOrder
    reference_id?: SortOrder
    action?: SortOrder
    description?: SortOrder
    created_by?: SortOrder
    created_at?: SortOrder
  }

  export type ActivityLogMaxOrderByAggregateInput = {
    id?: SortOrder
    module?: SortOrder
    reference_id?: SortOrder
    action?: SortOrder
    description?: SortOrder
    created_by?: SortOrder
    created_at?: SortOrder
  }

  export type ActivityLogMinOrderByAggregateInput = {
    id?: SortOrder
    module?: SortOrder
    reference_id?: SortOrder
    action?: SortOrder
    description?: SortOrder
    created_by?: SortOrder
    created_at?: SortOrder
  }

  export type EnumLogActionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LogAction | EnumLogActionFieldRefInput<$PrismaModel>
    in?: $Enums.LogAction[] | ListEnumLogActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.LogAction[] | ListEnumLogActionFieldRefInput<$PrismaModel>
    not?: NestedEnumLogActionWithAggregatesFilter<$PrismaModel> | $Enums.LogAction
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLogActionFilter<$PrismaModel>
    _max?: NestedEnumLogActionFilter<$PrismaModel>
  }

  export type UserCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type UserUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoleInput | UserUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoleInput | UserUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoleInput | UserUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoleInput | UserUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoleInput | UserUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoleInput | UserUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type RoleCreateNestedOneWithoutUsersInput = {
    create?: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    connectOrCreate?: RoleCreateOrConnectWithoutUsersInput
    connect?: RoleWhereUniqueInput
  }

  export type RoleUpdateOneWithoutUsersNestedInput = {
    create?: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    connectOrCreate?: RoleCreateOrConnectWithoutUsersInput
    upsert?: RoleUpsertWithoutUsersInput
    disconnect?: RoleWhereInput | boolean
    delete?: RoleWhereInput | boolean
    connect?: RoleWhereUniqueInput
    update?: XOR<XOR<RoleUpdateToOneWithWhereWithoutUsersInput, RoleUpdateWithoutUsersInput>, RoleUncheckedUpdateWithoutUsersInput>
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BukuBesarCreateNestedManyWithoutAkunInput = {
    create?: XOR<BukuBesarCreateWithoutAkunInput, BukuBesarUncheckedCreateWithoutAkunInput> | BukuBesarCreateWithoutAkunInput[] | BukuBesarUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutAkunInput | BukuBesarCreateOrConnectWithoutAkunInput[]
    createMany?: BukuBesarCreateManyAkunInputEnvelope
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
  }

  export type JurnalCreateNestedManyWithoutAkunInput = {
    create?: XOR<JurnalCreateWithoutAkunInput, JurnalUncheckedCreateWithoutAkunInput> | JurnalCreateWithoutAkunInput[] | JurnalUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutAkunInput | JurnalCreateOrConnectWithoutAkunInput[]
    createMany?: JurnalCreateManyAkunInputEnvelope
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
  }

  export type PesananPembelianCreateNestedManyWithoutAkunInput = {
    create?: XOR<PesananPembelianCreateWithoutAkunInput, PesananPembelianUncheckedCreateWithoutAkunInput> | PesananPembelianCreateWithoutAkunInput[] | PesananPembelianUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutAkunInput | PesananPembelianCreateOrConnectWithoutAkunInput[]
    createMany?: PesananPembelianCreateManyAkunInputEnvelope
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
  }

  export type BukuBesarUncheckedCreateNestedManyWithoutAkunInput = {
    create?: XOR<BukuBesarCreateWithoutAkunInput, BukuBesarUncheckedCreateWithoutAkunInput> | BukuBesarCreateWithoutAkunInput[] | BukuBesarUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutAkunInput | BukuBesarCreateOrConnectWithoutAkunInput[]
    createMany?: BukuBesarCreateManyAkunInputEnvelope
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
  }

  export type JurnalUncheckedCreateNestedManyWithoutAkunInput = {
    create?: XOR<JurnalCreateWithoutAkunInput, JurnalUncheckedCreateWithoutAkunInput> | JurnalCreateWithoutAkunInput[] | JurnalUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutAkunInput | JurnalCreateOrConnectWithoutAkunInput[]
    createMany?: JurnalCreateManyAkunInputEnvelope
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
  }

  export type PesananPembelianUncheckedCreateNestedManyWithoutAkunInput = {
    create?: XOR<PesananPembelianCreateWithoutAkunInput, PesananPembelianUncheckedCreateWithoutAkunInput> | PesananPembelianCreateWithoutAkunInput[] | PesananPembelianUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutAkunInput | PesananPembelianCreateOrConnectWithoutAkunInput[]
    createMany?: PesananPembelianCreateManyAkunInputEnvelope
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type BukuBesarUpdateManyWithoutAkunNestedInput = {
    create?: XOR<BukuBesarCreateWithoutAkunInput, BukuBesarUncheckedCreateWithoutAkunInput> | BukuBesarCreateWithoutAkunInput[] | BukuBesarUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutAkunInput | BukuBesarCreateOrConnectWithoutAkunInput[]
    upsert?: BukuBesarUpsertWithWhereUniqueWithoutAkunInput | BukuBesarUpsertWithWhereUniqueWithoutAkunInput[]
    createMany?: BukuBesarCreateManyAkunInputEnvelope
    set?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    disconnect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    delete?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    update?: BukuBesarUpdateWithWhereUniqueWithoutAkunInput | BukuBesarUpdateWithWhereUniqueWithoutAkunInput[]
    updateMany?: BukuBesarUpdateManyWithWhereWithoutAkunInput | BukuBesarUpdateManyWithWhereWithoutAkunInput[]
    deleteMany?: BukuBesarScalarWhereInput | BukuBesarScalarWhereInput[]
  }

  export type JurnalUpdateManyWithoutAkunNestedInput = {
    create?: XOR<JurnalCreateWithoutAkunInput, JurnalUncheckedCreateWithoutAkunInput> | JurnalCreateWithoutAkunInput[] | JurnalUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutAkunInput | JurnalCreateOrConnectWithoutAkunInput[]
    upsert?: JurnalUpsertWithWhereUniqueWithoutAkunInput | JurnalUpsertWithWhereUniqueWithoutAkunInput[]
    createMany?: JurnalCreateManyAkunInputEnvelope
    set?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    disconnect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    delete?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    update?: JurnalUpdateWithWhereUniqueWithoutAkunInput | JurnalUpdateWithWhereUniqueWithoutAkunInput[]
    updateMany?: JurnalUpdateManyWithWhereWithoutAkunInput | JurnalUpdateManyWithWhereWithoutAkunInput[]
    deleteMany?: JurnalScalarWhereInput | JurnalScalarWhereInput[]
  }

  export type PesananPembelianUpdateManyWithoutAkunNestedInput = {
    create?: XOR<PesananPembelianCreateWithoutAkunInput, PesananPembelianUncheckedCreateWithoutAkunInput> | PesananPembelianCreateWithoutAkunInput[] | PesananPembelianUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutAkunInput | PesananPembelianCreateOrConnectWithoutAkunInput[]
    upsert?: PesananPembelianUpsertWithWhereUniqueWithoutAkunInput | PesananPembelianUpsertWithWhereUniqueWithoutAkunInput[]
    createMany?: PesananPembelianCreateManyAkunInputEnvelope
    set?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    disconnect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    delete?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    update?: PesananPembelianUpdateWithWhereUniqueWithoutAkunInput | PesananPembelianUpdateWithWhereUniqueWithoutAkunInput[]
    updateMany?: PesananPembelianUpdateManyWithWhereWithoutAkunInput | PesananPembelianUpdateManyWithWhereWithoutAkunInput[]
    deleteMany?: PesananPembelianScalarWhereInput | PesananPembelianScalarWhereInput[]
  }

  export type BukuBesarUncheckedUpdateManyWithoutAkunNestedInput = {
    create?: XOR<BukuBesarCreateWithoutAkunInput, BukuBesarUncheckedCreateWithoutAkunInput> | BukuBesarCreateWithoutAkunInput[] | BukuBesarUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutAkunInput | BukuBesarCreateOrConnectWithoutAkunInput[]
    upsert?: BukuBesarUpsertWithWhereUniqueWithoutAkunInput | BukuBesarUpsertWithWhereUniqueWithoutAkunInput[]
    createMany?: BukuBesarCreateManyAkunInputEnvelope
    set?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    disconnect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    delete?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    update?: BukuBesarUpdateWithWhereUniqueWithoutAkunInput | BukuBesarUpdateWithWhereUniqueWithoutAkunInput[]
    updateMany?: BukuBesarUpdateManyWithWhereWithoutAkunInput | BukuBesarUpdateManyWithWhereWithoutAkunInput[]
    deleteMany?: BukuBesarScalarWhereInput | BukuBesarScalarWhereInput[]
  }

  export type JurnalUncheckedUpdateManyWithoutAkunNestedInput = {
    create?: XOR<JurnalCreateWithoutAkunInput, JurnalUncheckedCreateWithoutAkunInput> | JurnalCreateWithoutAkunInput[] | JurnalUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutAkunInput | JurnalCreateOrConnectWithoutAkunInput[]
    upsert?: JurnalUpsertWithWhereUniqueWithoutAkunInput | JurnalUpsertWithWhereUniqueWithoutAkunInput[]
    createMany?: JurnalCreateManyAkunInputEnvelope
    set?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    disconnect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    delete?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    update?: JurnalUpdateWithWhereUniqueWithoutAkunInput | JurnalUpdateWithWhereUniqueWithoutAkunInput[]
    updateMany?: JurnalUpdateManyWithWhereWithoutAkunInput | JurnalUpdateManyWithWhereWithoutAkunInput[]
    deleteMany?: JurnalScalarWhereInput | JurnalScalarWhereInput[]
  }

  export type PesananPembelianUncheckedUpdateManyWithoutAkunNestedInput = {
    create?: XOR<PesananPembelianCreateWithoutAkunInput, PesananPembelianUncheckedCreateWithoutAkunInput> | PesananPembelianCreateWithoutAkunInput[] | PesananPembelianUncheckedCreateWithoutAkunInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutAkunInput | PesananPembelianCreateOrConnectWithoutAkunInput[]
    upsert?: PesananPembelianUpsertWithWhereUniqueWithoutAkunInput | PesananPembelianUpsertWithWhereUniqueWithoutAkunInput[]
    createMany?: PesananPembelianCreateManyAkunInputEnvelope
    set?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    disconnect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    delete?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    update?: PesananPembelianUpdateWithWhereUniqueWithoutAkunInput | PesananPembelianUpdateWithWhereUniqueWithoutAkunInput[]
    updateMany?: PesananPembelianUpdateManyWithWhereWithoutAkunInput | PesananPembelianUpdateManyWithWhereWithoutAkunInput[]
    deleteMany?: PesananPembelianScalarWhereInput | PesananPembelianScalarWhereInput[]
  }

  export type AkunCreateNestedOneWithoutJurnalInput = {
    create?: XOR<AkunCreateWithoutJurnalInput, AkunUncheckedCreateWithoutJurnalInput>
    connectOrCreate?: AkunCreateOrConnectWithoutJurnalInput
    connect?: AkunWhereUniqueInput
  }

  export type SupplierCreateNestedOneWithoutJurnalsInput = {
    create?: XOR<SupplierCreateWithoutJurnalsInput, SupplierUncheckedCreateWithoutJurnalsInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutJurnalsInput
    connect?: SupplierWhereUniqueInput
  }

  export type PesananPembelianCreateNestedOneWithoutJurnalInput = {
    create?: XOR<PesananPembelianCreateWithoutJurnalInput, PesananPembelianUncheckedCreateWithoutJurnalInput>
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutJurnalInput
    connect?: PesananPembelianWhereUniqueInput
  }

  export type FakturCreateNestedOneWithoutJurnalInput = {
    create?: XOR<FakturCreateWithoutJurnalInput, FakturUncheckedCreateWithoutJurnalInput>
    connectOrCreate?: FakturCreateOrConnectWithoutJurnalInput
    connect?: FakturWhereUniqueInput
  }

  export type AkunUpdateOneWithoutJurnalNestedInput = {
    create?: XOR<AkunCreateWithoutJurnalInput, AkunUncheckedCreateWithoutJurnalInput>
    connectOrCreate?: AkunCreateOrConnectWithoutJurnalInput
    upsert?: AkunUpsertWithoutJurnalInput
    disconnect?: AkunWhereInput | boolean
    delete?: AkunWhereInput | boolean
    connect?: AkunWhereUniqueInput
    update?: XOR<XOR<AkunUpdateToOneWithWhereWithoutJurnalInput, AkunUpdateWithoutJurnalInput>, AkunUncheckedUpdateWithoutJurnalInput>
  }

  export type SupplierUpdateOneWithoutJurnalsNestedInput = {
    create?: XOR<SupplierCreateWithoutJurnalsInput, SupplierUncheckedCreateWithoutJurnalsInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutJurnalsInput
    upsert?: SupplierUpsertWithoutJurnalsInput
    disconnect?: SupplierWhereInput | boolean
    delete?: SupplierWhereInput | boolean
    connect?: SupplierWhereUniqueInput
    update?: XOR<XOR<SupplierUpdateToOneWithWhereWithoutJurnalsInput, SupplierUpdateWithoutJurnalsInput>, SupplierUncheckedUpdateWithoutJurnalsInput>
  }

  export type PesananPembelianUpdateOneWithoutJurnalNestedInput = {
    create?: XOR<PesananPembelianCreateWithoutJurnalInput, PesananPembelianUncheckedCreateWithoutJurnalInput>
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutJurnalInput
    upsert?: PesananPembelianUpsertWithoutJurnalInput
    disconnect?: PesananPembelianWhereInput | boolean
    delete?: PesananPembelianWhereInput | boolean
    connect?: PesananPembelianWhereUniqueInput
    update?: XOR<XOR<PesananPembelianUpdateToOneWithWhereWithoutJurnalInput, PesananPembelianUpdateWithoutJurnalInput>, PesananPembelianUncheckedUpdateWithoutJurnalInput>
  }

  export type FakturUpdateOneWithoutJurnalNestedInput = {
    create?: XOR<FakturCreateWithoutJurnalInput, FakturUncheckedCreateWithoutJurnalInput>
    connectOrCreate?: FakturCreateOrConnectWithoutJurnalInput
    upsert?: FakturUpsertWithoutJurnalInput
    disconnect?: FakturWhereInput | boolean
    delete?: FakturWhereInput | boolean
    connect?: FakturWhereUniqueInput
    update?: XOR<XOR<FakturUpdateToOneWithWhereWithoutJurnalInput, FakturUpdateWithoutJurnalInput>, FakturUncheckedUpdateWithoutJurnalInput>
  }

  export type AkunCreateNestedOneWithoutBuku_besarInput = {
    create?: XOR<AkunCreateWithoutBuku_besarInput, AkunUncheckedCreateWithoutBuku_besarInput>
    connectOrCreate?: AkunCreateOrConnectWithoutBuku_besarInput
    connect?: AkunWhereUniqueInput
  }

  export type SupplierCreateNestedOneWithoutBuku_besarsInput = {
    create?: XOR<SupplierCreateWithoutBuku_besarsInput, SupplierUncheckedCreateWithoutBuku_besarsInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutBuku_besarsInput
    connect?: SupplierWhereUniqueInput
  }

  export type PesananPembelianCreateNestedOneWithoutBuku_besarInput = {
    create?: XOR<PesananPembelianCreateWithoutBuku_besarInput, PesananPembelianUncheckedCreateWithoutBuku_besarInput>
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutBuku_besarInput
    connect?: PesananPembelianWhereUniqueInput
  }

  export type FakturCreateNestedOneWithoutBuku_besarInput = {
    create?: XOR<FakturCreateWithoutBuku_besarInput, FakturUncheckedCreateWithoutBuku_besarInput>
    connectOrCreate?: FakturCreateOrConnectWithoutBuku_besarInput
    connect?: FakturWhereUniqueInput
  }

  export type AkunUpdateOneWithoutBuku_besarNestedInput = {
    create?: XOR<AkunCreateWithoutBuku_besarInput, AkunUncheckedCreateWithoutBuku_besarInput>
    connectOrCreate?: AkunCreateOrConnectWithoutBuku_besarInput
    upsert?: AkunUpsertWithoutBuku_besarInput
    disconnect?: AkunWhereInput | boolean
    delete?: AkunWhereInput | boolean
    connect?: AkunWhereUniqueInput
    update?: XOR<XOR<AkunUpdateToOneWithWhereWithoutBuku_besarInput, AkunUpdateWithoutBuku_besarInput>, AkunUncheckedUpdateWithoutBuku_besarInput>
  }

  export type SupplierUpdateOneWithoutBuku_besarsNestedInput = {
    create?: XOR<SupplierCreateWithoutBuku_besarsInput, SupplierUncheckedCreateWithoutBuku_besarsInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutBuku_besarsInput
    upsert?: SupplierUpsertWithoutBuku_besarsInput
    disconnect?: SupplierWhereInput | boolean
    delete?: SupplierWhereInput | boolean
    connect?: SupplierWhereUniqueInput
    update?: XOR<XOR<SupplierUpdateToOneWithWhereWithoutBuku_besarsInput, SupplierUpdateWithoutBuku_besarsInput>, SupplierUncheckedUpdateWithoutBuku_besarsInput>
  }

  export type PesananPembelianUpdateOneWithoutBuku_besarNestedInput = {
    create?: XOR<PesananPembelianCreateWithoutBuku_besarInput, PesananPembelianUncheckedCreateWithoutBuku_besarInput>
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutBuku_besarInput
    upsert?: PesananPembelianUpsertWithoutBuku_besarInput
    disconnect?: PesananPembelianWhereInput | boolean
    delete?: PesananPembelianWhereInput | boolean
    connect?: PesananPembelianWhereUniqueInput
    update?: XOR<XOR<PesananPembelianUpdateToOneWithWhereWithoutBuku_besarInput, PesananPembelianUpdateWithoutBuku_besarInput>, PesananPembelianUncheckedUpdateWithoutBuku_besarInput>
  }

  export type FakturUpdateOneWithoutBuku_besarNestedInput = {
    create?: XOR<FakturCreateWithoutBuku_besarInput, FakturUncheckedCreateWithoutBuku_besarInput>
    connectOrCreate?: FakturCreateOrConnectWithoutBuku_besarInput
    upsert?: FakturUpsertWithoutBuku_besarInput
    disconnect?: FakturWhereInput | boolean
    delete?: FakturWhereInput | boolean
    connect?: FakturWhereUniqueInput
    update?: XOR<XOR<FakturUpdateToOneWithWhereWithoutBuku_besarInput, FakturUpdateWithoutBuku_besarInput>, FakturUncheckedUpdateWithoutBuku_besarInput>
  }

  export type BukuBesarCreateNestedManyWithoutSuppliersInput = {
    create?: XOR<BukuBesarCreateWithoutSuppliersInput, BukuBesarUncheckedCreateWithoutSuppliersInput> | BukuBesarCreateWithoutSuppliersInput[] | BukuBesarUncheckedCreateWithoutSuppliersInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutSuppliersInput | BukuBesarCreateOrConnectWithoutSuppliersInput[]
    createMany?: BukuBesarCreateManySuppliersInputEnvelope
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
  }

  export type JurnalCreateNestedManyWithoutSuppliersInput = {
    create?: XOR<JurnalCreateWithoutSuppliersInput, JurnalUncheckedCreateWithoutSuppliersInput> | JurnalCreateWithoutSuppliersInput[] | JurnalUncheckedCreateWithoutSuppliersInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutSuppliersInput | JurnalCreateOrConnectWithoutSuppliersInput[]
    createMany?: JurnalCreateManySuppliersInputEnvelope
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
  }

  export type PesananPembelianCreateNestedManyWithoutSupplierInput = {
    create?: XOR<PesananPembelianCreateWithoutSupplierInput, PesananPembelianUncheckedCreateWithoutSupplierInput> | PesananPembelianCreateWithoutSupplierInput[] | PesananPembelianUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutSupplierInput | PesananPembelianCreateOrConnectWithoutSupplierInput[]
    createMany?: PesananPembelianCreateManySupplierInputEnvelope
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
  }

  export type PermintaanPembelianCreateNestedManyWithoutSupplierInput = {
    create?: XOR<PermintaanPembelianCreateWithoutSupplierInput, PermintaanPembelianUncheckedCreateWithoutSupplierInput> | PermintaanPembelianCreateWithoutSupplierInput[] | PermintaanPembelianUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PermintaanPembelianCreateOrConnectWithoutSupplierInput | PermintaanPembelianCreateOrConnectWithoutSupplierInput[]
    createMany?: PermintaanPembelianCreateManySupplierInputEnvelope
    connect?: PermintaanPembelianWhereUniqueInput | PermintaanPembelianWhereUniqueInput[]
  }

  export type FakturCreateNestedManyWithoutSupplierInput = {
    create?: XOR<FakturCreateWithoutSupplierInput, FakturUncheckedCreateWithoutSupplierInput> | FakturCreateWithoutSupplierInput[] | FakturUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutSupplierInput | FakturCreateOrConnectWithoutSupplierInput[]
    createMany?: FakturCreateManySupplierInputEnvelope
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
  }

  export type PembayaranCreateNestedManyWithoutSupplierInput = {
    create?: XOR<PembayaranCreateWithoutSupplierInput, PembayaranUncheckedCreateWithoutSupplierInput> | PembayaranCreateWithoutSupplierInput[] | PembayaranUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutSupplierInput | PembayaranCreateOrConnectWithoutSupplierInput[]
    createMany?: PembayaranCreateManySupplierInputEnvelope
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
  }

  export type BukuBesarUncheckedCreateNestedManyWithoutSuppliersInput = {
    create?: XOR<BukuBesarCreateWithoutSuppliersInput, BukuBesarUncheckedCreateWithoutSuppliersInput> | BukuBesarCreateWithoutSuppliersInput[] | BukuBesarUncheckedCreateWithoutSuppliersInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutSuppliersInput | BukuBesarCreateOrConnectWithoutSuppliersInput[]
    createMany?: BukuBesarCreateManySuppliersInputEnvelope
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
  }

  export type JurnalUncheckedCreateNestedManyWithoutSuppliersInput = {
    create?: XOR<JurnalCreateWithoutSuppliersInput, JurnalUncheckedCreateWithoutSuppliersInput> | JurnalCreateWithoutSuppliersInput[] | JurnalUncheckedCreateWithoutSuppliersInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutSuppliersInput | JurnalCreateOrConnectWithoutSuppliersInput[]
    createMany?: JurnalCreateManySuppliersInputEnvelope
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
  }

  export type PesananPembelianUncheckedCreateNestedManyWithoutSupplierInput = {
    create?: XOR<PesananPembelianCreateWithoutSupplierInput, PesananPembelianUncheckedCreateWithoutSupplierInput> | PesananPembelianCreateWithoutSupplierInput[] | PesananPembelianUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutSupplierInput | PesananPembelianCreateOrConnectWithoutSupplierInput[]
    createMany?: PesananPembelianCreateManySupplierInputEnvelope
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
  }

  export type PermintaanPembelianUncheckedCreateNestedManyWithoutSupplierInput = {
    create?: XOR<PermintaanPembelianCreateWithoutSupplierInput, PermintaanPembelianUncheckedCreateWithoutSupplierInput> | PermintaanPembelianCreateWithoutSupplierInput[] | PermintaanPembelianUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PermintaanPembelianCreateOrConnectWithoutSupplierInput | PermintaanPembelianCreateOrConnectWithoutSupplierInput[]
    createMany?: PermintaanPembelianCreateManySupplierInputEnvelope
    connect?: PermintaanPembelianWhereUniqueInput | PermintaanPembelianWhereUniqueInput[]
  }

  export type FakturUncheckedCreateNestedManyWithoutSupplierInput = {
    create?: XOR<FakturCreateWithoutSupplierInput, FakturUncheckedCreateWithoutSupplierInput> | FakturCreateWithoutSupplierInput[] | FakturUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutSupplierInput | FakturCreateOrConnectWithoutSupplierInput[]
    createMany?: FakturCreateManySupplierInputEnvelope
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
  }

  export type PembayaranUncheckedCreateNestedManyWithoutSupplierInput = {
    create?: XOR<PembayaranCreateWithoutSupplierInput, PembayaranUncheckedCreateWithoutSupplierInput> | PembayaranCreateWithoutSupplierInput[] | PembayaranUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutSupplierInput | PembayaranCreateOrConnectWithoutSupplierInput[]
    createMany?: PembayaranCreateManySupplierInputEnvelope
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BukuBesarUpdateManyWithoutSuppliersNestedInput = {
    create?: XOR<BukuBesarCreateWithoutSuppliersInput, BukuBesarUncheckedCreateWithoutSuppliersInput> | BukuBesarCreateWithoutSuppliersInput[] | BukuBesarUncheckedCreateWithoutSuppliersInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutSuppliersInput | BukuBesarCreateOrConnectWithoutSuppliersInput[]
    upsert?: BukuBesarUpsertWithWhereUniqueWithoutSuppliersInput | BukuBesarUpsertWithWhereUniqueWithoutSuppliersInput[]
    createMany?: BukuBesarCreateManySuppliersInputEnvelope
    set?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    disconnect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    delete?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    update?: BukuBesarUpdateWithWhereUniqueWithoutSuppliersInput | BukuBesarUpdateWithWhereUniqueWithoutSuppliersInput[]
    updateMany?: BukuBesarUpdateManyWithWhereWithoutSuppliersInput | BukuBesarUpdateManyWithWhereWithoutSuppliersInput[]
    deleteMany?: BukuBesarScalarWhereInput | BukuBesarScalarWhereInput[]
  }

  export type JurnalUpdateManyWithoutSuppliersNestedInput = {
    create?: XOR<JurnalCreateWithoutSuppliersInput, JurnalUncheckedCreateWithoutSuppliersInput> | JurnalCreateWithoutSuppliersInput[] | JurnalUncheckedCreateWithoutSuppliersInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutSuppliersInput | JurnalCreateOrConnectWithoutSuppliersInput[]
    upsert?: JurnalUpsertWithWhereUniqueWithoutSuppliersInput | JurnalUpsertWithWhereUniqueWithoutSuppliersInput[]
    createMany?: JurnalCreateManySuppliersInputEnvelope
    set?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    disconnect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    delete?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    update?: JurnalUpdateWithWhereUniqueWithoutSuppliersInput | JurnalUpdateWithWhereUniqueWithoutSuppliersInput[]
    updateMany?: JurnalUpdateManyWithWhereWithoutSuppliersInput | JurnalUpdateManyWithWhereWithoutSuppliersInput[]
    deleteMany?: JurnalScalarWhereInput | JurnalScalarWhereInput[]
  }

  export type PesananPembelianUpdateManyWithoutSupplierNestedInput = {
    create?: XOR<PesananPembelianCreateWithoutSupplierInput, PesananPembelianUncheckedCreateWithoutSupplierInput> | PesananPembelianCreateWithoutSupplierInput[] | PesananPembelianUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutSupplierInput | PesananPembelianCreateOrConnectWithoutSupplierInput[]
    upsert?: PesananPembelianUpsertWithWhereUniqueWithoutSupplierInput | PesananPembelianUpsertWithWhereUniqueWithoutSupplierInput[]
    createMany?: PesananPembelianCreateManySupplierInputEnvelope
    set?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    disconnect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    delete?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    update?: PesananPembelianUpdateWithWhereUniqueWithoutSupplierInput | PesananPembelianUpdateWithWhereUniqueWithoutSupplierInput[]
    updateMany?: PesananPembelianUpdateManyWithWhereWithoutSupplierInput | PesananPembelianUpdateManyWithWhereWithoutSupplierInput[]
    deleteMany?: PesananPembelianScalarWhereInput | PesananPembelianScalarWhereInput[]
  }

  export type PermintaanPembelianUpdateManyWithoutSupplierNestedInput = {
    create?: XOR<PermintaanPembelianCreateWithoutSupplierInput, PermintaanPembelianUncheckedCreateWithoutSupplierInput> | PermintaanPembelianCreateWithoutSupplierInput[] | PermintaanPembelianUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PermintaanPembelianCreateOrConnectWithoutSupplierInput | PermintaanPembelianCreateOrConnectWithoutSupplierInput[]
    upsert?: PermintaanPembelianUpsertWithWhereUniqueWithoutSupplierInput | PermintaanPembelianUpsertWithWhereUniqueWithoutSupplierInput[]
    createMany?: PermintaanPembelianCreateManySupplierInputEnvelope
    set?: PermintaanPembelianWhereUniqueInput | PermintaanPembelianWhereUniqueInput[]
    disconnect?: PermintaanPembelianWhereUniqueInput | PermintaanPembelianWhereUniqueInput[]
    delete?: PermintaanPembelianWhereUniqueInput | PermintaanPembelianWhereUniqueInput[]
    connect?: PermintaanPembelianWhereUniqueInput | PermintaanPembelianWhereUniqueInput[]
    update?: PermintaanPembelianUpdateWithWhereUniqueWithoutSupplierInput | PermintaanPembelianUpdateWithWhereUniqueWithoutSupplierInput[]
    updateMany?: PermintaanPembelianUpdateManyWithWhereWithoutSupplierInput | PermintaanPembelianUpdateManyWithWhereWithoutSupplierInput[]
    deleteMany?: PermintaanPembelianScalarWhereInput | PermintaanPembelianScalarWhereInput[]
  }

  export type FakturUpdateManyWithoutSupplierNestedInput = {
    create?: XOR<FakturCreateWithoutSupplierInput, FakturUncheckedCreateWithoutSupplierInput> | FakturCreateWithoutSupplierInput[] | FakturUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutSupplierInput | FakturCreateOrConnectWithoutSupplierInput[]
    upsert?: FakturUpsertWithWhereUniqueWithoutSupplierInput | FakturUpsertWithWhereUniqueWithoutSupplierInput[]
    createMany?: FakturCreateManySupplierInputEnvelope
    set?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    disconnect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    delete?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    update?: FakturUpdateWithWhereUniqueWithoutSupplierInput | FakturUpdateWithWhereUniqueWithoutSupplierInput[]
    updateMany?: FakturUpdateManyWithWhereWithoutSupplierInput | FakturUpdateManyWithWhereWithoutSupplierInput[]
    deleteMany?: FakturScalarWhereInput | FakturScalarWhereInput[]
  }

  export type PembayaranUpdateManyWithoutSupplierNestedInput = {
    create?: XOR<PembayaranCreateWithoutSupplierInput, PembayaranUncheckedCreateWithoutSupplierInput> | PembayaranCreateWithoutSupplierInput[] | PembayaranUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutSupplierInput | PembayaranCreateOrConnectWithoutSupplierInput[]
    upsert?: PembayaranUpsertWithWhereUniqueWithoutSupplierInput | PembayaranUpsertWithWhereUniqueWithoutSupplierInput[]
    createMany?: PembayaranCreateManySupplierInputEnvelope
    set?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    disconnect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    delete?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    update?: PembayaranUpdateWithWhereUniqueWithoutSupplierInput | PembayaranUpdateWithWhereUniqueWithoutSupplierInput[]
    updateMany?: PembayaranUpdateManyWithWhereWithoutSupplierInput | PembayaranUpdateManyWithWhereWithoutSupplierInput[]
    deleteMany?: PembayaranScalarWhereInput | PembayaranScalarWhereInput[]
  }

  export type BukuBesarUncheckedUpdateManyWithoutSuppliersNestedInput = {
    create?: XOR<BukuBesarCreateWithoutSuppliersInput, BukuBesarUncheckedCreateWithoutSuppliersInput> | BukuBesarCreateWithoutSuppliersInput[] | BukuBesarUncheckedCreateWithoutSuppliersInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutSuppliersInput | BukuBesarCreateOrConnectWithoutSuppliersInput[]
    upsert?: BukuBesarUpsertWithWhereUniqueWithoutSuppliersInput | BukuBesarUpsertWithWhereUniqueWithoutSuppliersInput[]
    createMany?: BukuBesarCreateManySuppliersInputEnvelope
    set?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    disconnect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    delete?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    update?: BukuBesarUpdateWithWhereUniqueWithoutSuppliersInput | BukuBesarUpdateWithWhereUniqueWithoutSuppliersInput[]
    updateMany?: BukuBesarUpdateManyWithWhereWithoutSuppliersInput | BukuBesarUpdateManyWithWhereWithoutSuppliersInput[]
    deleteMany?: BukuBesarScalarWhereInput | BukuBesarScalarWhereInput[]
  }

  export type JurnalUncheckedUpdateManyWithoutSuppliersNestedInput = {
    create?: XOR<JurnalCreateWithoutSuppliersInput, JurnalUncheckedCreateWithoutSuppliersInput> | JurnalCreateWithoutSuppliersInput[] | JurnalUncheckedCreateWithoutSuppliersInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutSuppliersInput | JurnalCreateOrConnectWithoutSuppliersInput[]
    upsert?: JurnalUpsertWithWhereUniqueWithoutSuppliersInput | JurnalUpsertWithWhereUniqueWithoutSuppliersInput[]
    createMany?: JurnalCreateManySuppliersInputEnvelope
    set?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    disconnect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    delete?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    update?: JurnalUpdateWithWhereUniqueWithoutSuppliersInput | JurnalUpdateWithWhereUniqueWithoutSuppliersInput[]
    updateMany?: JurnalUpdateManyWithWhereWithoutSuppliersInput | JurnalUpdateManyWithWhereWithoutSuppliersInput[]
    deleteMany?: JurnalScalarWhereInput | JurnalScalarWhereInput[]
  }

  export type PesananPembelianUncheckedUpdateManyWithoutSupplierNestedInput = {
    create?: XOR<PesananPembelianCreateWithoutSupplierInput, PesananPembelianUncheckedCreateWithoutSupplierInput> | PesananPembelianCreateWithoutSupplierInput[] | PesananPembelianUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutSupplierInput | PesananPembelianCreateOrConnectWithoutSupplierInput[]
    upsert?: PesananPembelianUpsertWithWhereUniqueWithoutSupplierInput | PesananPembelianUpsertWithWhereUniqueWithoutSupplierInput[]
    createMany?: PesananPembelianCreateManySupplierInputEnvelope
    set?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    disconnect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    delete?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    update?: PesananPembelianUpdateWithWhereUniqueWithoutSupplierInput | PesananPembelianUpdateWithWhereUniqueWithoutSupplierInput[]
    updateMany?: PesananPembelianUpdateManyWithWhereWithoutSupplierInput | PesananPembelianUpdateManyWithWhereWithoutSupplierInput[]
    deleteMany?: PesananPembelianScalarWhereInput | PesananPembelianScalarWhereInput[]
  }

  export type PermintaanPembelianUncheckedUpdateManyWithoutSupplierNestedInput = {
    create?: XOR<PermintaanPembelianCreateWithoutSupplierInput, PermintaanPembelianUncheckedCreateWithoutSupplierInput> | PermintaanPembelianCreateWithoutSupplierInput[] | PermintaanPembelianUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PermintaanPembelianCreateOrConnectWithoutSupplierInput | PermintaanPembelianCreateOrConnectWithoutSupplierInput[]
    upsert?: PermintaanPembelianUpsertWithWhereUniqueWithoutSupplierInput | PermintaanPembelianUpsertWithWhereUniqueWithoutSupplierInput[]
    createMany?: PermintaanPembelianCreateManySupplierInputEnvelope
    set?: PermintaanPembelianWhereUniqueInput | PermintaanPembelianWhereUniqueInput[]
    disconnect?: PermintaanPembelianWhereUniqueInput | PermintaanPembelianWhereUniqueInput[]
    delete?: PermintaanPembelianWhereUniqueInput | PermintaanPembelianWhereUniqueInput[]
    connect?: PermintaanPembelianWhereUniqueInput | PermintaanPembelianWhereUniqueInput[]
    update?: PermintaanPembelianUpdateWithWhereUniqueWithoutSupplierInput | PermintaanPembelianUpdateWithWhereUniqueWithoutSupplierInput[]
    updateMany?: PermintaanPembelianUpdateManyWithWhereWithoutSupplierInput | PermintaanPembelianUpdateManyWithWhereWithoutSupplierInput[]
    deleteMany?: PermintaanPembelianScalarWhereInput | PermintaanPembelianScalarWhereInput[]
  }

  export type FakturUncheckedUpdateManyWithoutSupplierNestedInput = {
    create?: XOR<FakturCreateWithoutSupplierInput, FakturUncheckedCreateWithoutSupplierInput> | FakturCreateWithoutSupplierInput[] | FakturUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutSupplierInput | FakturCreateOrConnectWithoutSupplierInput[]
    upsert?: FakturUpsertWithWhereUniqueWithoutSupplierInput | FakturUpsertWithWhereUniqueWithoutSupplierInput[]
    createMany?: FakturCreateManySupplierInputEnvelope
    set?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    disconnect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    delete?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    update?: FakturUpdateWithWhereUniqueWithoutSupplierInput | FakturUpdateWithWhereUniqueWithoutSupplierInput[]
    updateMany?: FakturUpdateManyWithWhereWithoutSupplierInput | FakturUpdateManyWithWhereWithoutSupplierInput[]
    deleteMany?: FakturScalarWhereInput | FakturScalarWhereInput[]
  }

  export type PembayaranUncheckedUpdateManyWithoutSupplierNestedInput = {
    create?: XOR<PembayaranCreateWithoutSupplierInput, PembayaranUncheckedCreateWithoutSupplierInput> | PembayaranCreateWithoutSupplierInput[] | PembayaranUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutSupplierInput | PembayaranCreateOrConnectWithoutSupplierInput[]
    upsert?: PembayaranUpsertWithWhereUniqueWithoutSupplierInput | PembayaranUpsertWithWhereUniqueWithoutSupplierInput[]
    createMany?: PembayaranCreateManySupplierInputEnvelope
    set?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    disconnect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    delete?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    update?: PembayaranUpdateWithWhereUniqueWithoutSupplierInput | PembayaranUpdateWithWhereUniqueWithoutSupplierInput[]
    updateMany?: PembayaranUpdateManyWithWhereWithoutSupplierInput | PembayaranUpdateManyWithWhereWithoutSupplierInput[]
    deleteMany?: PembayaranScalarWhereInput | PembayaranScalarWhereInput[]
  }

  export type PesananPembelianCreateNestedManyWithoutPermintaan_pembelianInput = {
    create?: XOR<PesananPembelianCreateWithoutPermintaan_pembelianInput, PesananPembelianUncheckedCreateWithoutPermintaan_pembelianInput> | PesananPembelianCreateWithoutPermintaan_pembelianInput[] | PesananPembelianUncheckedCreateWithoutPermintaan_pembelianInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutPermintaan_pembelianInput | PesananPembelianCreateOrConnectWithoutPermintaan_pembelianInput[]
    createMany?: PesananPembelianCreateManyPermintaan_pembelianInputEnvelope
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
  }

  export type SupplierCreateNestedOneWithoutPermintaanPembelianInput = {
    create?: XOR<SupplierCreateWithoutPermintaanPembelianInput, SupplierUncheckedCreateWithoutPermintaanPembelianInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutPermintaanPembelianInput
    connect?: SupplierWhereUniqueInput
  }

  export type PesananPembelianUncheckedCreateNestedManyWithoutPermintaan_pembelianInput = {
    create?: XOR<PesananPembelianCreateWithoutPermintaan_pembelianInput, PesananPembelianUncheckedCreateWithoutPermintaan_pembelianInput> | PesananPembelianCreateWithoutPermintaan_pembelianInput[] | PesananPembelianUncheckedCreateWithoutPermintaan_pembelianInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutPermintaan_pembelianInput | PesananPembelianCreateOrConnectWithoutPermintaan_pembelianInput[]
    createMany?: PesananPembelianCreateManyPermintaan_pembelianInputEnvelope
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
  }

  export type PesananPembelianUpdateManyWithoutPermintaan_pembelianNestedInput = {
    create?: XOR<PesananPembelianCreateWithoutPermintaan_pembelianInput, PesananPembelianUncheckedCreateWithoutPermintaan_pembelianInput> | PesananPembelianCreateWithoutPermintaan_pembelianInput[] | PesananPembelianUncheckedCreateWithoutPermintaan_pembelianInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutPermintaan_pembelianInput | PesananPembelianCreateOrConnectWithoutPermintaan_pembelianInput[]
    upsert?: PesananPembelianUpsertWithWhereUniqueWithoutPermintaan_pembelianInput | PesananPembelianUpsertWithWhereUniqueWithoutPermintaan_pembelianInput[]
    createMany?: PesananPembelianCreateManyPermintaan_pembelianInputEnvelope
    set?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    disconnect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    delete?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    update?: PesananPembelianUpdateWithWhereUniqueWithoutPermintaan_pembelianInput | PesananPembelianUpdateWithWhereUniqueWithoutPermintaan_pembelianInput[]
    updateMany?: PesananPembelianUpdateManyWithWhereWithoutPermintaan_pembelianInput | PesananPembelianUpdateManyWithWhereWithoutPermintaan_pembelianInput[]
    deleteMany?: PesananPembelianScalarWhereInput | PesananPembelianScalarWhereInput[]
  }

  export type SupplierUpdateOneWithoutPermintaanPembelianNestedInput = {
    create?: XOR<SupplierCreateWithoutPermintaanPembelianInput, SupplierUncheckedCreateWithoutPermintaanPembelianInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutPermintaanPembelianInput
    upsert?: SupplierUpsertWithoutPermintaanPembelianInput
    disconnect?: SupplierWhereInput | boolean
    delete?: SupplierWhereInput | boolean
    connect?: SupplierWhereUniqueInput
    update?: XOR<XOR<SupplierUpdateToOneWithWhereWithoutPermintaanPembelianInput, SupplierUpdateWithoutPermintaanPembelianInput>, SupplierUncheckedUpdateWithoutPermintaanPembelianInput>
  }

  export type PesananPembelianUncheckedUpdateManyWithoutPermintaan_pembelianNestedInput = {
    create?: XOR<PesananPembelianCreateWithoutPermintaan_pembelianInput, PesananPembelianUncheckedCreateWithoutPermintaan_pembelianInput> | PesananPembelianCreateWithoutPermintaan_pembelianInput[] | PesananPembelianUncheckedCreateWithoutPermintaan_pembelianInput[]
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutPermintaan_pembelianInput | PesananPembelianCreateOrConnectWithoutPermintaan_pembelianInput[]
    upsert?: PesananPembelianUpsertWithWhereUniqueWithoutPermintaan_pembelianInput | PesananPembelianUpsertWithWhereUniqueWithoutPermintaan_pembelianInput[]
    createMany?: PesananPembelianCreateManyPermintaan_pembelianInputEnvelope
    set?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    disconnect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    delete?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    connect?: PesananPembelianWhereUniqueInput | PesananPembelianWhereUniqueInput[]
    update?: PesananPembelianUpdateWithWhereUniqueWithoutPermintaan_pembelianInput | PesananPembelianUpdateWithWhereUniqueWithoutPermintaan_pembelianInput[]
    updateMany?: PesananPembelianUpdateManyWithWhereWithoutPermintaan_pembelianInput | PesananPembelianUpdateManyWithWhereWithoutPermintaan_pembelianInput[]
    deleteMany?: PesananPembelianScalarWhereInput | PesananPembelianScalarWhereInput[]
  }

  export type AkunCreateNestedOneWithoutPesanan_pembelianInput = {
    create?: XOR<AkunCreateWithoutPesanan_pembelianInput, AkunUncheckedCreateWithoutPesanan_pembelianInput>
    connectOrCreate?: AkunCreateOrConnectWithoutPesanan_pembelianInput
    connect?: AkunWhereUniqueInput
  }

  export type SupplierCreateNestedOneWithoutPesanan_pembelianInput = {
    create?: XOR<SupplierCreateWithoutPesanan_pembelianInput, SupplierUncheckedCreateWithoutPesanan_pembelianInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutPesanan_pembelianInput
    connect?: SupplierWhereUniqueInput
  }

  export type PermintaanPembelianCreateNestedOneWithoutPesanan_pembelianInput = {
    create?: XOR<PermintaanPembelianCreateWithoutPesanan_pembelianInput, PermintaanPembelianUncheckedCreateWithoutPesanan_pembelianInput>
    connectOrCreate?: PermintaanPembelianCreateOrConnectWithoutPesanan_pembelianInput
    connect?: PermintaanPembelianWhereUniqueInput
  }

  export type BukuBesarCreateNestedManyWithoutPesanan_pembelianInput = {
    create?: XOR<BukuBesarCreateWithoutPesanan_pembelianInput, BukuBesarUncheckedCreateWithoutPesanan_pembelianInput> | BukuBesarCreateWithoutPesanan_pembelianInput[] | BukuBesarUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutPesanan_pembelianInput | BukuBesarCreateOrConnectWithoutPesanan_pembelianInput[]
    createMany?: BukuBesarCreateManyPesanan_pembelianInputEnvelope
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
  }

  export type JurnalCreateNestedManyWithoutPesanan_pembelianInput = {
    create?: XOR<JurnalCreateWithoutPesanan_pembelianInput, JurnalUncheckedCreateWithoutPesanan_pembelianInput> | JurnalCreateWithoutPesanan_pembelianInput[] | JurnalUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutPesanan_pembelianInput | JurnalCreateOrConnectWithoutPesanan_pembelianInput[]
    createMany?: JurnalCreateManyPesanan_pembelianInputEnvelope
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
  }

  export type PembayaranCreateNestedManyWithoutPesanan_pembelianInput = {
    create?: XOR<PembayaranCreateWithoutPesanan_pembelianInput, PembayaranUncheckedCreateWithoutPesanan_pembelianInput> | PembayaranCreateWithoutPesanan_pembelianInput[] | PembayaranUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutPesanan_pembelianInput | PembayaranCreateOrConnectWithoutPesanan_pembelianInput[]
    createMany?: PembayaranCreateManyPesanan_pembelianInputEnvelope
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
  }

  export type PenerimaanBarangCreateNestedManyWithoutPesanan_pembelianInput = {
    create?: XOR<PenerimaanBarangCreateWithoutPesanan_pembelianInput, PenerimaanBarangUncheckedCreateWithoutPesanan_pembelianInput> | PenerimaanBarangCreateWithoutPesanan_pembelianInput[] | PenerimaanBarangUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: PenerimaanBarangCreateOrConnectWithoutPesanan_pembelianInput | PenerimaanBarangCreateOrConnectWithoutPesanan_pembelianInput[]
    createMany?: PenerimaanBarangCreateManyPesanan_pembelianInputEnvelope
    connect?: PenerimaanBarangWhereUniqueInput | PenerimaanBarangWhereUniqueInput[]
  }

  export type FakturCreateNestedManyWithoutPesanan_pembelianInput = {
    create?: XOR<FakturCreateWithoutPesanan_pembelianInput, FakturUncheckedCreateWithoutPesanan_pembelianInput> | FakturCreateWithoutPesanan_pembelianInput[] | FakturUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutPesanan_pembelianInput | FakturCreateOrConnectWithoutPesanan_pembelianInput[]
    createMany?: FakturCreateManyPesanan_pembelianInputEnvelope
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
  }

  export type BukuBesarUncheckedCreateNestedManyWithoutPesanan_pembelianInput = {
    create?: XOR<BukuBesarCreateWithoutPesanan_pembelianInput, BukuBesarUncheckedCreateWithoutPesanan_pembelianInput> | BukuBesarCreateWithoutPesanan_pembelianInput[] | BukuBesarUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutPesanan_pembelianInput | BukuBesarCreateOrConnectWithoutPesanan_pembelianInput[]
    createMany?: BukuBesarCreateManyPesanan_pembelianInputEnvelope
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
  }

  export type JurnalUncheckedCreateNestedManyWithoutPesanan_pembelianInput = {
    create?: XOR<JurnalCreateWithoutPesanan_pembelianInput, JurnalUncheckedCreateWithoutPesanan_pembelianInput> | JurnalCreateWithoutPesanan_pembelianInput[] | JurnalUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutPesanan_pembelianInput | JurnalCreateOrConnectWithoutPesanan_pembelianInput[]
    createMany?: JurnalCreateManyPesanan_pembelianInputEnvelope
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
  }

  export type PembayaranUncheckedCreateNestedManyWithoutPesanan_pembelianInput = {
    create?: XOR<PembayaranCreateWithoutPesanan_pembelianInput, PembayaranUncheckedCreateWithoutPesanan_pembelianInput> | PembayaranCreateWithoutPesanan_pembelianInput[] | PembayaranUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutPesanan_pembelianInput | PembayaranCreateOrConnectWithoutPesanan_pembelianInput[]
    createMany?: PembayaranCreateManyPesanan_pembelianInputEnvelope
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
  }

  export type PenerimaanBarangUncheckedCreateNestedManyWithoutPesanan_pembelianInput = {
    create?: XOR<PenerimaanBarangCreateWithoutPesanan_pembelianInput, PenerimaanBarangUncheckedCreateWithoutPesanan_pembelianInput> | PenerimaanBarangCreateWithoutPesanan_pembelianInput[] | PenerimaanBarangUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: PenerimaanBarangCreateOrConnectWithoutPesanan_pembelianInput | PenerimaanBarangCreateOrConnectWithoutPesanan_pembelianInput[]
    createMany?: PenerimaanBarangCreateManyPesanan_pembelianInputEnvelope
    connect?: PenerimaanBarangWhereUniqueInput | PenerimaanBarangWhereUniqueInput[]
  }

  export type FakturUncheckedCreateNestedManyWithoutPesanan_pembelianInput = {
    create?: XOR<FakturCreateWithoutPesanan_pembelianInput, FakturUncheckedCreateWithoutPesanan_pembelianInput> | FakturCreateWithoutPesanan_pembelianInput[] | FakturUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutPesanan_pembelianInput | FakturCreateOrConnectWithoutPesanan_pembelianInput[]
    createMany?: FakturCreateManyPesanan_pembelianInputEnvelope
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
  }

  export type EnumTipePembayaranFieldUpdateOperationsInput = {
    set?: $Enums.TipePembayaran
  }

  export type AkunUpdateOneWithoutPesanan_pembelianNestedInput = {
    create?: XOR<AkunCreateWithoutPesanan_pembelianInput, AkunUncheckedCreateWithoutPesanan_pembelianInput>
    connectOrCreate?: AkunCreateOrConnectWithoutPesanan_pembelianInput
    upsert?: AkunUpsertWithoutPesanan_pembelianInput
    disconnect?: AkunWhereInput | boolean
    delete?: AkunWhereInput | boolean
    connect?: AkunWhereUniqueInput
    update?: XOR<XOR<AkunUpdateToOneWithWhereWithoutPesanan_pembelianInput, AkunUpdateWithoutPesanan_pembelianInput>, AkunUncheckedUpdateWithoutPesanan_pembelianInput>
  }

  export type SupplierUpdateOneWithoutPesanan_pembelianNestedInput = {
    create?: XOR<SupplierCreateWithoutPesanan_pembelianInput, SupplierUncheckedCreateWithoutPesanan_pembelianInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutPesanan_pembelianInput
    upsert?: SupplierUpsertWithoutPesanan_pembelianInput
    disconnect?: SupplierWhereInput | boolean
    delete?: SupplierWhereInput | boolean
    connect?: SupplierWhereUniqueInput
    update?: XOR<XOR<SupplierUpdateToOneWithWhereWithoutPesanan_pembelianInput, SupplierUpdateWithoutPesanan_pembelianInput>, SupplierUncheckedUpdateWithoutPesanan_pembelianInput>
  }

  export type PermintaanPembelianUpdateOneWithoutPesanan_pembelianNestedInput = {
    create?: XOR<PermintaanPembelianCreateWithoutPesanan_pembelianInput, PermintaanPembelianUncheckedCreateWithoutPesanan_pembelianInput>
    connectOrCreate?: PermintaanPembelianCreateOrConnectWithoutPesanan_pembelianInput
    upsert?: PermintaanPembelianUpsertWithoutPesanan_pembelianInput
    disconnect?: PermintaanPembelianWhereInput | boolean
    delete?: PermintaanPembelianWhereInput | boolean
    connect?: PermintaanPembelianWhereUniqueInput
    update?: XOR<XOR<PermintaanPembelianUpdateToOneWithWhereWithoutPesanan_pembelianInput, PermintaanPembelianUpdateWithoutPesanan_pembelianInput>, PermintaanPembelianUncheckedUpdateWithoutPesanan_pembelianInput>
  }

  export type BukuBesarUpdateManyWithoutPesanan_pembelianNestedInput = {
    create?: XOR<BukuBesarCreateWithoutPesanan_pembelianInput, BukuBesarUncheckedCreateWithoutPesanan_pembelianInput> | BukuBesarCreateWithoutPesanan_pembelianInput[] | BukuBesarUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutPesanan_pembelianInput | BukuBesarCreateOrConnectWithoutPesanan_pembelianInput[]
    upsert?: BukuBesarUpsertWithWhereUniqueWithoutPesanan_pembelianInput | BukuBesarUpsertWithWhereUniqueWithoutPesanan_pembelianInput[]
    createMany?: BukuBesarCreateManyPesanan_pembelianInputEnvelope
    set?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    disconnect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    delete?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    update?: BukuBesarUpdateWithWhereUniqueWithoutPesanan_pembelianInput | BukuBesarUpdateWithWhereUniqueWithoutPesanan_pembelianInput[]
    updateMany?: BukuBesarUpdateManyWithWhereWithoutPesanan_pembelianInput | BukuBesarUpdateManyWithWhereWithoutPesanan_pembelianInput[]
    deleteMany?: BukuBesarScalarWhereInput | BukuBesarScalarWhereInput[]
  }

  export type JurnalUpdateManyWithoutPesanan_pembelianNestedInput = {
    create?: XOR<JurnalCreateWithoutPesanan_pembelianInput, JurnalUncheckedCreateWithoutPesanan_pembelianInput> | JurnalCreateWithoutPesanan_pembelianInput[] | JurnalUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutPesanan_pembelianInput | JurnalCreateOrConnectWithoutPesanan_pembelianInput[]
    upsert?: JurnalUpsertWithWhereUniqueWithoutPesanan_pembelianInput | JurnalUpsertWithWhereUniqueWithoutPesanan_pembelianInput[]
    createMany?: JurnalCreateManyPesanan_pembelianInputEnvelope
    set?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    disconnect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    delete?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    update?: JurnalUpdateWithWhereUniqueWithoutPesanan_pembelianInput | JurnalUpdateWithWhereUniqueWithoutPesanan_pembelianInput[]
    updateMany?: JurnalUpdateManyWithWhereWithoutPesanan_pembelianInput | JurnalUpdateManyWithWhereWithoutPesanan_pembelianInput[]
    deleteMany?: JurnalScalarWhereInput | JurnalScalarWhereInput[]
  }

  export type PembayaranUpdateManyWithoutPesanan_pembelianNestedInput = {
    create?: XOR<PembayaranCreateWithoutPesanan_pembelianInput, PembayaranUncheckedCreateWithoutPesanan_pembelianInput> | PembayaranCreateWithoutPesanan_pembelianInput[] | PembayaranUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutPesanan_pembelianInput | PembayaranCreateOrConnectWithoutPesanan_pembelianInput[]
    upsert?: PembayaranUpsertWithWhereUniqueWithoutPesanan_pembelianInput | PembayaranUpsertWithWhereUniqueWithoutPesanan_pembelianInput[]
    createMany?: PembayaranCreateManyPesanan_pembelianInputEnvelope
    set?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    disconnect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    delete?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    update?: PembayaranUpdateWithWhereUniqueWithoutPesanan_pembelianInput | PembayaranUpdateWithWhereUniqueWithoutPesanan_pembelianInput[]
    updateMany?: PembayaranUpdateManyWithWhereWithoutPesanan_pembelianInput | PembayaranUpdateManyWithWhereWithoutPesanan_pembelianInput[]
    deleteMany?: PembayaranScalarWhereInput | PembayaranScalarWhereInput[]
  }

  export type PenerimaanBarangUpdateManyWithoutPesanan_pembelianNestedInput = {
    create?: XOR<PenerimaanBarangCreateWithoutPesanan_pembelianInput, PenerimaanBarangUncheckedCreateWithoutPesanan_pembelianInput> | PenerimaanBarangCreateWithoutPesanan_pembelianInput[] | PenerimaanBarangUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: PenerimaanBarangCreateOrConnectWithoutPesanan_pembelianInput | PenerimaanBarangCreateOrConnectWithoutPesanan_pembelianInput[]
    upsert?: PenerimaanBarangUpsertWithWhereUniqueWithoutPesanan_pembelianInput | PenerimaanBarangUpsertWithWhereUniqueWithoutPesanan_pembelianInput[]
    createMany?: PenerimaanBarangCreateManyPesanan_pembelianInputEnvelope
    set?: PenerimaanBarangWhereUniqueInput | PenerimaanBarangWhereUniqueInput[]
    disconnect?: PenerimaanBarangWhereUniqueInput | PenerimaanBarangWhereUniqueInput[]
    delete?: PenerimaanBarangWhereUniqueInput | PenerimaanBarangWhereUniqueInput[]
    connect?: PenerimaanBarangWhereUniqueInput | PenerimaanBarangWhereUniqueInput[]
    update?: PenerimaanBarangUpdateWithWhereUniqueWithoutPesanan_pembelianInput | PenerimaanBarangUpdateWithWhereUniqueWithoutPesanan_pembelianInput[]
    updateMany?: PenerimaanBarangUpdateManyWithWhereWithoutPesanan_pembelianInput | PenerimaanBarangUpdateManyWithWhereWithoutPesanan_pembelianInput[]
    deleteMany?: PenerimaanBarangScalarWhereInput | PenerimaanBarangScalarWhereInput[]
  }

  export type FakturUpdateManyWithoutPesanan_pembelianNestedInput = {
    create?: XOR<FakturCreateWithoutPesanan_pembelianInput, FakturUncheckedCreateWithoutPesanan_pembelianInput> | FakturCreateWithoutPesanan_pembelianInput[] | FakturUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutPesanan_pembelianInput | FakturCreateOrConnectWithoutPesanan_pembelianInput[]
    upsert?: FakturUpsertWithWhereUniqueWithoutPesanan_pembelianInput | FakturUpsertWithWhereUniqueWithoutPesanan_pembelianInput[]
    createMany?: FakturCreateManyPesanan_pembelianInputEnvelope
    set?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    disconnect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    delete?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    update?: FakturUpdateWithWhereUniqueWithoutPesanan_pembelianInput | FakturUpdateWithWhereUniqueWithoutPesanan_pembelianInput[]
    updateMany?: FakturUpdateManyWithWhereWithoutPesanan_pembelianInput | FakturUpdateManyWithWhereWithoutPesanan_pembelianInput[]
    deleteMany?: FakturScalarWhereInput | FakturScalarWhereInput[]
  }

  export type BukuBesarUncheckedUpdateManyWithoutPesanan_pembelianNestedInput = {
    create?: XOR<BukuBesarCreateWithoutPesanan_pembelianInput, BukuBesarUncheckedCreateWithoutPesanan_pembelianInput> | BukuBesarCreateWithoutPesanan_pembelianInput[] | BukuBesarUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutPesanan_pembelianInput | BukuBesarCreateOrConnectWithoutPesanan_pembelianInput[]
    upsert?: BukuBesarUpsertWithWhereUniqueWithoutPesanan_pembelianInput | BukuBesarUpsertWithWhereUniqueWithoutPesanan_pembelianInput[]
    createMany?: BukuBesarCreateManyPesanan_pembelianInputEnvelope
    set?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    disconnect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    delete?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    update?: BukuBesarUpdateWithWhereUniqueWithoutPesanan_pembelianInput | BukuBesarUpdateWithWhereUniqueWithoutPesanan_pembelianInput[]
    updateMany?: BukuBesarUpdateManyWithWhereWithoutPesanan_pembelianInput | BukuBesarUpdateManyWithWhereWithoutPesanan_pembelianInput[]
    deleteMany?: BukuBesarScalarWhereInput | BukuBesarScalarWhereInput[]
  }

  export type JurnalUncheckedUpdateManyWithoutPesanan_pembelianNestedInput = {
    create?: XOR<JurnalCreateWithoutPesanan_pembelianInput, JurnalUncheckedCreateWithoutPesanan_pembelianInput> | JurnalCreateWithoutPesanan_pembelianInput[] | JurnalUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutPesanan_pembelianInput | JurnalCreateOrConnectWithoutPesanan_pembelianInput[]
    upsert?: JurnalUpsertWithWhereUniqueWithoutPesanan_pembelianInput | JurnalUpsertWithWhereUniqueWithoutPesanan_pembelianInput[]
    createMany?: JurnalCreateManyPesanan_pembelianInputEnvelope
    set?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    disconnect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    delete?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    update?: JurnalUpdateWithWhereUniqueWithoutPesanan_pembelianInput | JurnalUpdateWithWhereUniqueWithoutPesanan_pembelianInput[]
    updateMany?: JurnalUpdateManyWithWhereWithoutPesanan_pembelianInput | JurnalUpdateManyWithWhereWithoutPesanan_pembelianInput[]
    deleteMany?: JurnalScalarWhereInput | JurnalScalarWhereInput[]
  }

  export type PembayaranUncheckedUpdateManyWithoutPesanan_pembelianNestedInput = {
    create?: XOR<PembayaranCreateWithoutPesanan_pembelianInput, PembayaranUncheckedCreateWithoutPesanan_pembelianInput> | PembayaranCreateWithoutPesanan_pembelianInput[] | PembayaranUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutPesanan_pembelianInput | PembayaranCreateOrConnectWithoutPesanan_pembelianInput[]
    upsert?: PembayaranUpsertWithWhereUniqueWithoutPesanan_pembelianInput | PembayaranUpsertWithWhereUniqueWithoutPesanan_pembelianInput[]
    createMany?: PembayaranCreateManyPesanan_pembelianInputEnvelope
    set?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    disconnect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    delete?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    update?: PembayaranUpdateWithWhereUniqueWithoutPesanan_pembelianInput | PembayaranUpdateWithWhereUniqueWithoutPesanan_pembelianInput[]
    updateMany?: PembayaranUpdateManyWithWhereWithoutPesanan_pembelianInput | PembayaranUpdateManyWithWhereWithoutPesanan_pembelianInput[]
    deleteMany?: PembayaranScalarWhereInput | PembayaranScalarWhereInput[]
  }

  export type PenerimaanBarangUncheckedUpdateManyWithoutPesanan_pembelianNestedInput = {
    create?: XOR<PenerimaanBarangCreateWithoutPesanan_pembelianInput, PenerimaanBarangUncheckedCreateWithoutPesanan_pembelianInput> | PenerimaanBarangCreateWithoutPesanan_pembelianInput[] | PenerimaanBarangUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: PenerimaanBarangCreateOrConnectWithoutPesanan_pembelianInput | PenerimaanBarangCreateOrConnectWithoutPesanan_pembelianInput[]
    upsert?: PenerimaanBarangUpsertWithWhereUniqueWithoutPesanan_pembelianInput | PenerimaanBarangUpsertWithWhereUniqueWithoutPesanan_pembelianInput[]
    createMany?: PenerimaanBarangCreateManyPesanan_pembelianInputEnvelope
    set?: PenerimaanBarangWhereUniqueInput | PenerimaanBarangWhereUniqueInput[]
    disconnect?: PenerimaanBarangWhereUniqueInput | PenerimaanBarangWhereUniqueInput[]
    delete?: PenerimaanBarangWhereUniqueInput | PenerimaanBarangWhereUniqueInput[]
    connect?: PenerimaanBarangWhereUniqueInput | PenerimaanBarangWhereUniqueInput[]
    update?: PenerimaanBarangUpdateWithWhereUniqueWithoutPesanan_pembelianInput | PenerimaanBarangUpdateWithWhereUniqueWithoutPesanan_pembelianInput[]
    updateMany?: PenerimaanBarangUpdateManyWithWhereWithoutPesanan_pembelianInput | PenerimaanBarangUpdateManyWithWhereWithoutPesanan_pembelianInput[]
    deleteMany?: PenerimaanBarangScalarWhereInput | PenerimaanBarangScalarWhereInput[]
  }

  export type FakturUncheckedUpdateManyWithoutPesanan_pembelianNestedInput = {
    create?: XOR<FakturCreateWithoutPesanan_pembelianInput, FakturUncheckedCreateWithoutPesanan_pembelianInput> | FakturCreateWithoutPesanan_pembelianInput[] | FakturUncheckedCreateWithoutPesanan_pembelianInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutPesanan_pembelianInput | FakturCreateOrConnectWithoutPesanan_pembelianInput[]
    upsert?: FakturUpsertWithWhereUniqueWithoutPesanan_pembelianInput | FakturUpsertWithWhereUniqueWithoutPesanan_pembelianInput[]
    createMany?: FakturCreateManyPesanan_pembelianInputEnvelope
    set?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    disconnect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    delete?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    update?: FakturUpdateWithWhereUniqueWithoutPesanan_pembelianInput | FakturUpdateWithWhereUniqueWithoutPesanan_pembelianInput[]
    updateMany?: FakturUpdateManyWithWhereWithoutPesanan_pembelianInput | FakturUpdateManyWithWhereWithoutPesanan_pembelianInput[]
    deleteMany?: FakturScalarWhereInput | FakturScalarWhereInput[]
  }

  export type PesananPembelianCreateNestedOneWithoutPenerimaan_barangInput = {
    create?: XOR<PesananPembelianCreateWithoutPenerimaan_barangInput, PesananPembelianUncheckedCreateWithoutPenerimaan_barangInput>
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutPenerimaan_barangInput
    connect?: PesananPembelianWhereUniqueInput
  }

  export type FakturCreateNestedManyWithoutPenerimaan_barangInput = {
    create?: XOR<FakturCreateWithoutPenerimaan_barangInput, FakturUncheckedCreateWithoutPenerimaan_barangInput> | FakturCreateWithoutPenerimaan_barangInput[] | FakturUncheckedCreateWithoutPenerimaan_barangInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutPenerimaan_barangInput | FakturCreateOrConnectWithoutPenerimaan_barangInput[]
    createMany?: FakturCreateManyPenerimaan_barangInputEnvelope
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
  }

  export type FakturUncheckedCreateNestedManyWithoutPenerimaan_barangInput = {
    create?: XOR<FakturCreateWithoutPenerimaan_barangInput, FakturUncheckedCreateWithoutPenerimaan_barangInput> | FakturCreateWithoutPenerimaan_barangInput[] | FakturUncheckedCreateWithoutPenerimaan_barangInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutPenerimaan_barangInput | FakturCreateOrConnectWithoutPenerimaan_barangInput[]
    createMany?: FakturCreateManyPenerimaan_barangInputEnvelope
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
  }

  export type PesananPembelianUpdateOneWithoutPenerimaan_barangNestedInput = {
    create?: XOR<PesananPembelianCreateWithoutPenerimaan_barangInput, PesananPembelianUncheckedCreateWithoutPenerimaan_barangInput>
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutPenerimaan_barangInput
    upsert?: PesananPembelianUpsertWithoutPenerimaan_barangInput
    disconnect?: PesananPembelianWhereInput | boolean
    delete?: PesananPembelianWhereInput | boolean
    connect?: PesananPembelianWhereUniqueInput
    update?: XOR<XOR<PesananPembelianUpdateToOneWithWhereWithoutPenerimaan_barangInput, PesananPembelianUpdateWithoutPenerimaan_barangInput>, PesananPembelianUncheckedUpdateWithoutPenerimaan_barangInput>
  }

  export type FakturUpdateManyWithoutPenerimaan_barangNestedInput = {
    create?: XOR<FakturCreateWithoutPenerimaan_barangInput, FakturUncheckedCreateWithoutPenerimaan_barangInput> | FakturCreateWithoutPenerimaan_barangInput[] | FakturUncheckedCreateWithoutPenerimaan_barangInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutPenerimaan_barangInput | FakturCreateOrConnectWithoutPenerimaan_barangInput[]
    upsert?: FakturUpsertWithWhereUniqueWithoutPenerimaan_barangInput | FakturUpsertWithWhereUniqueWithoutPenerimaan_barangInput[]
    createMany?: FakturCreateManyPenerimaan_barangInputEnvelope
    set?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    disconnect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    delete?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    update?: FakturUpdateWithWhereUniqueWithoutPenerimaan_barangInput | FakturUpdateWithWhereUniqueWithoutPenerimaan_barangInput[]
    updateMany?: FakturUpdateManyWithWhereWithoutPenerimaan_barangInput | FakturUpdateManyWithWhereWithoutPenerimaan_barangInput[]
    deleteMany?: FakturScalarWhereInput | FakturScalarWhereInput[]
  }

  export type FakturUncheckedUpdateManyWithoutPenerimaan_barangNestedInput = {
    create?: XOR<FakturCreateWithoutPenerimaan_barangInput, FakturUncheckedCreateWithoutPenerimaan_barangInput> | FakturCreateWithoutPenerimaan_barangInput[] | FakturUncheckedCreateWithoutPenerimaan_barangInput[]
    connectOrCreate?: FakturCreateOrConnectWithoutPenerimaan_barangInput | FakturCreateOrConnectWithoutPenerimaan_barangInput[]
    upsert?: FakturUpsertWithWhereUniqueWithoutPenerimaan_barangInput | FakturUpsertWithWhereUniqueWithoutPenerimaan_barangInput[]
    createMany?: FakturCreateManyPenerimaan_barangInputEnvelope
    set?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    disconnect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    delete?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    connect?: FakturWhereUniqueInput | FakturWhereUniqueInput[]
    update?: FakturUpdateWithWhereUniqueWithoutPenerimaan_barangInput | FakturUpdateWithWhereUniqueWithoutPenerimaan_barangInput[]
    updateMany?: FakturUpdateManyWithWhereWithoutPenerimaan_barangInput | FakturUpdateManyWithWhereWithoutPenerimaan_barangInput[]
    deleteMany?: FakturScalarWhereInput | FakturScalarWhereInput[]
  }

  export type PesananPembelianCreateNestedOneWithoutFakturInput = {
    create?: XOR<PesananPembelianCreateWithoutFakturInput, PesananPembelianUncheckedCreateWithoutFakturInput>
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutFakturInput
    connect?: PesananPembelianWhereUniqueInput
  }

  export type PenerimaanBarangCreateNestedOneWithoutFakturInput = {
    create?: XOR<PenerimaanBarangCreateWithoutFakturInput, PenerimaanBarangUncheckedCreateWithoutFakturInput>
    connectOrCreate?: PenerimaanBarangCreateOrConnectWithoutFakturInput
    connect?: PenerimaanBarangWhereUniqueInput
  }

  export type SupplierCreateNestedOneWithoutFakturInput = {
    create?: XOR<SupplierCreateWithoutFakturInput, SupplierUncheckedCreateWithoutFakturInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutFakturInput
    connect?: SupplierWhereUniqueInput
  }

  export type PembayaranCreateNestedManyWithoutFakturInput = {
    create?: XOR<PembayaranCreateWithoutFakturInput, PembayaranUncheckedCreateWithoutFakturInput> | PembayaranCreateWithoutFakturInput[] | PembayaranUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutFakturInput | PembayaranCreateOrConnectWithoutFakturInput[]
    createMany?: PembayaranCreateManyFakturInputEnvelope
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
  }

  export type JurnalCreateNestedManyWithoutFakturInput = {
    create?: XOR<JurnalCreateWithoutFakturInput, JurnalUncheckedCreateWithoutFakturInput> | JurnalCreateWithoutFakturInput[] | JurnalUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutFakturInput | JurnalCreateOrConnectWithoutFakturInput[]
    createMany?: JurnalCreateManyFakturInputEnvelope
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
  }

  export type BukuBesarCreateNestedManyWithoutFakturInput = {
    create?: XOR<BukuBesarCreateWithoutFakturInput, BukuBesarUncheckedCreateWithoutFakturInput> | BukuBesarCreateWithoutFakturInput[] | BukuBesarUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutFakturInput | BukuBesarCreateOrConnectWithoutFakturInput[]
    createMany?: BukuBesarCreateManyFakturInputEnvelope
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
  }

  export type PembayaranUncheckedCreateNestedManyWithoutFakturInput = {
    create?: XOR<PembayaranCreateWithoutFakturInput, PembayaranUncheckedCreateWithoutFakturInput> | PembayaranCreateWithoutFakturInput[] | PembayaranUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutFakturInput | PembayaranCreateOrConnectWithoutFakturInput[]
    createMany?: PembayaranCreateManyFakturInputEnvelope
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
  }

  export type JurnalUncheckedCreateNestedManyWithoutFakturInput = {
    create?: XOR<JurnalCreateWithoutFakturInput, JurnalUncheckedCreateWithoutFakturInput> | JurnalCreateWithoutFakturInput[] | JurnalUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutFakturInput | JurnalCreateOrConnectWithoutFakturInput[]
    createMany?: JurnalCreateManyFakturInputEnvelope
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
  }

  export type BukuBesarUncheckedCreateNestedManyWithoutFakturInput = {
    create?: XOR<BukuBesarCreateWithoutFakturInput, BukuBesarUncheckedCreateWithoutFakturInput> | BukuBesarCreateWithoutFakturInput[] | BukuBesarUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutFakturInput | BukuBesarCreateOrConnectWithoutFakturInput[]
    createMany?: BukuBesarCreateManyFakturInputEnvelope
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
  }

  export type EnumStatusFakturFieldUpdateOperationsInput = {
    set?: $Enums.StatusFaktur
  }

  export type PesananPembelianUpdateOneWithoutFakturNestedInput = {
    create?: XOR<PesananPembelianCreateWithoutFakturInput, PesananPembelianUncheckedCreateWithoutFakturInput>
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutFakturInput
    upsert?: PesananPembelianUpsertWithoutFakturInput
    disconnect?: PesananPembelianWhereInput | boolean
    delete?: PesananPembelianWhereInput | boolean
    connect?: PesananPembelianWhereUniqueInput
    update?: XOR<XOR<PesananPembelianUpdateToOneWithWhereWithoutFakturInput, PesananPembelianUpdateWithoutFakturInput>, PesananPembelianUncheckedUpdateWithoutFakturInput>
  }

  export type PenerimaanBarangUpdateOneWithoutFakturNestedInput = {
    create?: XOR<PenerimaanBarangCreateWithoutFakturInput, PenerimaanBarangUncheckedCreateWithoutFakturInput>
    connectOrCreate?: PenerimaanBarangCreateOrConnectWithoutFakturInput
    upsert?: PenerimaanBarangUpsertWithoutFakturInput
    disconnect?: PenerimaanBarangWhereInput | boolean
    delete?: PenerimaanBarangWhereInput | boolean
    connect?: PenerimaanBarangWhereUniqueInput
    update?: XOR<XOR<PenerimaanBarangUpdateToOneWithWhereWithoutFakturInput, PenerimaanBarangUpdateWithoutFakturInput>, PenerimaanBarangUncheckedUpdateWithoutFakturInput>
  }

  export type SupplierUpdateOneWithoutFakturNestedInput = {
    create?: XOR<SupplierCreateWithoutFakturInput, SupplierUncheckedCreateWithoutFakturInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutFakturInput
    upsert?: SupplierUpsertWithoutFakturInput
    disconnect?: SupplierWhereInput | boolean
    delete?: SupplierWhereInput | boolean
    connect?: SupplierWhereUniqueInput
    update?: XOR<XOR<SupplierUpdateToOneWithWhereWithoutFakturInput, SupplierUpdateWithoutFakturInput>, SupplierUncheckedUpdateWithoutFakturInput>
  }

  export type PembayaranUpdateManyWithoutFakturNestedInput = {
    create?: XOR<PembayaranCreateWithoutFakturInput, PembayaranUncheckedCreateWithoutFakturInput> | PembayaranCreateWithoutFakturInput[] | PembayaranUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutFakturInput | PembayaranCreateOrConnectWithoutFakturInput[]
    upsert?: PembayaranUpsertWithWhereUniqueWithoutFakturInput | PembayaranUpsertWithWhereUniqueWithoutFakturInput[]
    createMany?: PembayaranCreateManyFakturInputEnvelope
    set?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    disconnect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    delete?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    update?: PembayaranUpdateWithWhereUniqueWithoutFakturInput | PembayaranUpdateWithWhereUniqueWithoutFakturInput[]
    updateMany?: PembayaranUpdateManyWithWhereWithoutFakturInput | PembayaranUpdateManyWithWhereWithoutFakturInput[]
    deleteMany?: PembayaranScalarWhereInput | PembayaranScalarWhereInput[]
  }

  export type JurnalUpdateManyWithoutFakturNestedInput = {
    create?: XOR<JurnalCreateWithoutFakturInput, JurnalUncheckedCreateWithoutFakturInput> | JurnalCreateWithoutFakturInput[] | JurnalUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutFakturInput | JurnalCreateOrConnectWithoutFakturInput[]
    upsert?: JurnalUpsertWithWhereUniqueWithoutFakturInput | JurnalUpsertWithWhereUniqueWithoutFakturInput[]
    createMany?: JurnalCreateManyFakturInputEnvelope
    set?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    disconnect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    delete?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    update?: JurnalUpdateWithWhereUniqueWithoutFakturInput | JurnalUpdateWithWhereUniqueWithoutFakturInput[]
    updateMany?: JurnalUpdateManyWithWhereWithoutFakturInput | JurnalUpdateManyWithWhereWithoutFakturInput[]
    deleteMany?: JurnalScalarWhereInput | JurnalScalarWhereInput[]
  }

  export type BukuBesarUpdateManyWithoutFakturNestedInput = {
    create?: XOR<BukuBesarCreateWithoutFakturInput, BukuBesarUncheckedCreateWithoutFakturInput> | BukuBesarCreateWithoutFakturInput[] | BukuBesarUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutFakturInput | BukuBesarCreateOrConnectWithoutFakturInput[]
    upsert?: BukuBesarUpsertWithWhereUniqueWithoutFakturInput | BukuBesarUpsertWithWhereUniqueWithoutFakturInput[]
    createMany?: BukuBesarCreateManyFakturInputEnvelope
    set?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    disconnect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    delete?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    update?: BukuBesarUpdateWithWhereUniqueWithoutFakturInput | BukuBesarUpdateWithWhereUniqueWithoutFakturInput[]
    updateMany?: BukuBesarUpdateManyWithWhereWithoutFakturInput | BukuBesarUpdateManyWithWhereWithoutFakturInput[]
    deleteMany?: BukuBesarScalarWhereInput | BukuBesarScalarWhereInput[]
  }

  export type PembayaranUncheckedUpdateManyWithoutFakturNestedInput = {
    create?: XOR<PembayaranCreateWithoutFakturInput, PembayaranUncheckedCreateWithoutFakturInput> | PembayaranCreateWithoutFakturInput[] | PembayaranUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: PembayaranCreateOrConnectWithoutFakturInput | PembayaranCreateOrConnectWithoutFakturInput[]
    upsert?: PembayaranUpsertWithWhereUniqueWithoutFakturInput | PembayaranUpsertWithWhereUniqueWithoutFakturInput[]
    createMany?: PembayaranCreateManyFakturInputEnvelope
    set?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    disconnect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    delete?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    connect?: PembayaranWhereUniqueInput | PembayaranWhereUniqueInput[]
    update?: PembayaranUpdateWithWhereUniqueWithoutFakturInput | PembayaranUpdateWithWhereUniqueWithoutFakturInput[]
    updateMany?: PembayaranUpdateManyWithWhereWithoutFakturInput | PembayaranUpdateManyWithWhereWithoutFakturInput[]
    deleteMany?: PembayaranScalarWhereInput | PembayaranScalarWhereInput[]
  }

  export type JurnalUncheckedUpdateManyWithoutFakturNestedInput = {
    create?: XOR<JurnalCreateWithoutFakturInput, JurnalUncheckedCreateWithoutFakturInput> | JurnalCreateWithoutFakturInput[] | JurnalUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: JurnalCreateOrConnectWithoutFakturInput | JurnalCreateOrConnectWithoutFakturInput[]
    upsert?: JurnalUpsertWithWhereUniqueWithoutFakturInput | JurnalUpsertWithWhereUniqueWithoutFakturInput[]
    createMany?: JurnalCreateManyFakturInputEnvelope
    set?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    disconnect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    delete?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    connect?: JurnalWhereUniqueInput | JurnalWhereUniqueInput[]
    update?: JurnalUpdateWithWhereUniqueWithoutFakturInput | JurnalUpdateWithWhereUniqueWithoutFakturInput[]
    updateMany?: JurnalUpdateManyWithWhereWithoutFakturInput | JurnalUpdateManyWithWhereWithoutFakturInput[]
    deleteMany?: JurnalScalarWhereInput | JurnalScalarWhereInput[]
  }

  export type BukuBesarUncheckedUpdateManyWithoutFakturNestedInput = {
    create?: XOR<BukuBesarCreateWithoutFakturInput, BukuBesarUncheckedCreateWithoutFakturInput> | BukuBesarCreateWithoutFakturInput[] | BukuBesarUncheckedCreateWithoutFakturInput[]
    connectOrCreate?: BukuBesarCreateOrConnectWithoutFakturInput | BukuBesarCreateOrConnectWithoutFakturInput[]
    upsert?: BukuBesarUpsertWithWhereUniqueWithoutFakturInput | BukuBesarUpsertWithWhereUniqueWithoutFakturInput[]
    createMany?: BukuBesarCreateManyFakturInputEnvelope
    set?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    disconnect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    delete?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    connect?: BukuBesarWhereUniqueInput | BukuBesarWhereUniqueInput[]
    update?: BukuBesarUpdateWithWhereUniqueWithoutFakturInput | BukuBesarUpdateWithWhereUniqueWithoutFakturInput[]
    updateMany?: BukuBesarUpdateManyWithWhereWithoutFakturInput | BukuBesarUpdateManyWithWhereWithoutFakturInput[]
    deleteMany?: BukuBesarScalarWhereInput | BukuBesarScalarWhereInput[]
  }

  export type PesananPembelianCreateNestedOneWithoutPembayaranInput = {
    create?: XOR<PesananPembelianCreateWithoutPembayaranInput, PesananPembelianUncheckedCreateWithoutPembayaranInput>
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutPembayaranInput
    connect?: PesananPembelianWhereUniqueInput
  }

  export type FakturCreateNestedOneWithoutPembayaranInput = {
    create?: XOR<FakturCreateWithoutPembayaranInput, FakturUncheckedCreateWithoutPembayaranInput>
    connectOrCreate?: FakturCreateOrConnectWithoutPembayaranInput
    connect?: FakturWhereUniqueInput
  }

  export type SupplierCreateNestedOneWithoutPembayaranInput = {
    create?: XOR<SupplierCreateWithoutPembayaranInput, SupplierUncheckedCreateWithoutPembayaranInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutPembayaranInput
    connect?: SupplierWhereUniqueInput
  }

  export type PesananPembelianUpdateOneWithoutPembayaranNestedInput = {
    create?: XOR<PesananPembelianCreateWithoutPembayaranInput, PesananPembelianUncheckedCreateWithoutPembayaranInput>
    connectOrCreate?: PesananPembelianCreateOrConnectWithoutPembayaranInput
    upsert?: PesananPembelianUpsertWithoutPembayaranInput
    disconnect?: PesananPembelianWhereInput | boolean
    delete?: PesananPembelianWhereInput | boolean
    connect?: PesananPembelianWhereUniqueInput
    update?: XOR<XOR<PesananPembelianUpdateToOneWithWhereWithoutPembayaranInput, PesananPembelianUpdateWithoutPembayaranInput>, PesananPembelianUncheckedUpdateWithoutPembayaranInput>
  }

  export type FakturUpdateOneWithoutPembayaranNestedInput = {
    create?: XOR<FakturCreateWithoutPembayaranInput, FakturUncheckedCreateWithoutPembayaranInput>
    connectOrCreate?: FakturCreateOrConnectWithoutPembayaranInput
    upsert?: FakturUpsertWithoutPembayaranInput
    disconnect?: FakturWhereInput | boolean
    delete?: FakturWhereInput | boolean
    connect?: FakturWhereUniqueInput
    update?: XOR<XOR<FakturUpdateToOneWithWhereWithoutPembayaranInput, FakturUpdateWithoutPembayaranInput>, FakturUncheckedUpdateWithoutPembayaranInput>
  }

  export type SupplierUpdateOneWithoutPembayaranNestedInput = {
    create?: XOR<SupplierCreateWithoutPembayaranInput, SupplierUncheckedCreateWithoutPembayaranInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutPembayaranInput
    upsert?: SupplierUpsertWithoutPembayaranInput
    disconnect?: SupplierWhereInput | boolean
    delete?: SupplierWhereInput | boolean
    connect?: SupplierWhereUniqueInput
    update?: XOR<XOR<SupplierUpdateToOneWithWhereWithoutPembayaranInput, SupplierUpdateWithoutPembayaranInput>, SupplierUncheckedUpdateWithoutPembayaranInput>
  }

  export type EnumLogActionFieldUpdateOperationsInput = {
    set?: $Enums.LogAction
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedEnumTipePembayaranFilter<$PrismaModel = never> = {
    equals?: $Enums.TipePembayaran | EnumTipePembayaranFieldRefInput<$PrismaModel>
    in?: $Enums.TipePembayaran[] | ListEnumTipePembayaranFieldRefInput<$PrismaModel>
    notIn?: $Enums.TipePembayaran[] | ListEnumTipePembayaranFieldRefInput<$PrismaModel>
    not?: NestedEnumTipePembayaranFilter<$PrismaModel> | $Enums.TipePembayaran
  }

  export type NestedEnumTipePembayaranWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TipePembayaran | EnumTipePembayaranFieldRefInput<$PrismaModel>
    in?: $Enums.TipePembayaran[] | ListEnumTipePembayaranFieldRefInput<$PrismaModel>
    notIn?: $Enums.TipePembayaran[] | ListEnumTipePembayaranFieldRefInput<$PrismaModel>
    not?: NestedEnumTipePembayaranWithAggregatesFilter<$PrismaModel> | $Enums.TipePembayaran
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTipePembayaranFilter<$PrismaModel>
    _max?: NestedEnumTipePembayaranFilter<$PrismaModel>
  }

  export type NestedEnumStatusFakturFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusFaktur | EnumStatusFakturFieldRefInput<$PrismaModel>
    in?: $Enums.StatusFaktur[] | ListEnumStatusFakturFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusFaktur[] | ListEnumStatusFakturFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFakturFilter<$PrismaModel> | $Enums.StatusFaktur
  }

  export type NestedEnumStatusFakturWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusFaktur | EnumStatusFakturFieldRefInput<$PrismaModel>
    in?: $Enums.StatusFaktur[] | ListEnumStatusFakturFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusFaktur[] | ListEnumStatusFakturFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFakturWithAggregatesFilter<$PrismaModel> | $Enums.StatusFaktur
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusFakturFilter<$PrismaModel>
    _max?: NestedEnumStatusFakturFilter<$PrismaModel>
  }

  export type NestedEnumLogActionFilter<$PrismaModel = never> = {
    equals?: $Enums.LogAction | EnumLogActionFieldRefInput<$PrismaModel>
    in?: $Enums.LogAction[] | ListEnumLogActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.LogAction[] | ListEnumLogActionFieldRefInput<$PrismaModel>
    not?: NestedEnumLogActionFilter<$PrismaModel> | $Enums.LogAction
  }

  export type NestedEnumLogActionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LogAction | EnumLogActionFieldRefInput<$PrismaModel>
    in?: $Enums.LogAction[] | ListEnumLogActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.LogAction[] | ListEnumLogActionFieldRefInput<$PrismaModel>
    not?: NestedEnumLogActionWithAggregatesFilter<$PrismaModel> | $Enums.LogAction
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLogActionFilter<$PrismaModel>
    _max?: NestedEnumLogActionFilter<$PrismaModel>
  }

  export type UserCreateWithoutRoleInput = {
    id?: string
    name: string
    email: string
    password: string
    created_at?: Date | string
  }

  export type UserUncheckedCreateWithoutRoleInput = {
    id?: string
    name: string
    email: string
    password: string
    created_at?: Date | string
  }

  export type UserCreateOrConnectWithoutRoleInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput>
  }

  export type UserCreateManyRoleInputEnvelope = {
    data: UserCreateManyRoleInput | UserCreateManyRoleInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithWhereUniqueWithoutRoleInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutRoleInput, UserUncheckedUpdateWithoutRoleInput>
    create: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput>
  }

  export type UserUpdateWithWhereUniqueWithoutRoleInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutRoleInput, UserUncheckedUpdateWithoutRoleInput>
  }

  export type UserUpdateManyWithWhereWithoutRoleInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutRoleInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    id_role?: StringNullableFilter<"User"> | string | null
    created_at?: DateTimeFilter<"User"> | Date | string
  }

  export type RoleCreateWithoutUsersInput = {
    id?: string
    name: string
    created_at?: Date | string
  }

  export type RoleUncheckedCreateWithoutUsersInput = {
    id?: string
    name: string
    created_at?: Date | string
  }

  export type RoleCreateOrConnectWithoutUsersInput = {
    where: RoleWhereUniqueInput
    create: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
  }

  export type RoleUpsertWithoutUsersInput = {
    update: XOR<RoleUpdateWithoutUsersInput, RoleUncheckedUpdateWithoutUsersInput>
    create: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    where?: RoleWhereInput
  }

  export type RoleUpdateToOneWithWhereWithoutUsersInput = {
    where?: RoleWhereInput
    data: XOR<RoleUpdateWithoutUsersInput, RoleUncheckedUpdateWithoutUsersInput>
  }

  export type RoleUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarCreateWithoutAkunInput = {
    id?: string
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
    suppliers?: SupplierCreateNestedOneWithoutBuku_besarsInput
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutBuku_besarInput
    faktur?: FakturCreateNestedOneWithoutBuku_besarInput
  }

  export type BukuBesarUncheckedCreateWithoutAkunInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
  }

  export type BukuBesarCreateOrConnectWithoutAkunInput = {
    where: BukuBesarWhereUniqueInput
    create: XOR<BukuBesarCreateWithoutAkunInput, BukuBesarUncheckedCreateWithoutAkunInput>
  }

  export type BukuBesarCreateManyAkunInputEnvelope = {
    data: BukuBesarCreateManyAkunInput | BukuBesarCreateManyAkunInput[]
    skipDuplicates?: boolean
  }

  export type JurnalCreateWithoutAkunInput = {
    id?: string
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
    suppliers?: SupplierCreateNestedOneWithoutJurnalsInput
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutJurnalInput
    faktur?: FakturCreateNestedOneWithoutJurnalInput
  }

  export type JurnalUncheckedCreateWithoutAkunInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
  }

  export type JurnalCreateOrConnectWithoutAkunInput = {
    where: JurnalWhereUniqueInput
    create: XOR<JurnalCreateWithoutAkunInput, JurnalUncheckedCreateWithoutAkunInput>
  }

  export type JurnalCreateManyAkunInputEnvelope = {
    data: JurnalCreateManyAkunInput | JurnalCreateManyAkunInput[]
    skipDuplicates?: boolean
  }

  export type PesananPembelianCreateWithoutAkunInput = {
    id?: string
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    supplier?: SupplierCreateNestedOneWithoutPesanan_pembelianInput
    permintaan_pembelian?: PermintaanPembelianCreateNestedOneWithoutPesanan_pembelianInput
    buku_besar?: BukuBesarCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianUncheckedCreateWithoutAkunInput = {
    id?: string
    id_supplier?: string | null
    id_permintaan_pembelian?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturUncheckedCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianCreateOrConnectWithoutAkunInput = {
    where: PesananPembelianWhereUniqueInput
    create: XOR<PesananPembelianCreateWithoutAkunInput, PesananPembelianUncheckedCreateWithoutAkunInput>
  }

  export type PesananPembelianCreateManyAkunInputEnvelope = {
    data: PesananPembelianCreateManyAkunInput | PesananPembelianCreateManyAkunInput[]
    skipDuplicates?: boolean
  }

  export type BukuBesarUpsertWithWhereUniqueWithoutAkunInput = {
    where: BukuBesarWhereUniqueInput
    update: XOR<BukuBesarUpdateWithoutAkunInput, BukuBesarUncheckedUpdateWithoutAkunInput>
    create: XOR<BukuBesarCreateWithoutAkunInput, BukuBesarUncheckedCreateWithoutAkunInput>
  }

  export type BukuBesarUpdateWithWhereUniqueWithoutAkunInput = {
    where: BukuBesarWhereUniqueInput
    data: XOR<BukuBesarUpdateWithoutAkunInput, BukuBesarUncheckedUpdateWithoutAkunInput>
  }

  export type BukuBesarUpdateManyWithWhereWithoutAkunInput = {
    where: BukuBesarScalarWhereInput
    data: XOR<BukuBesarUpdateManyMutationInput, BukuBesarUncheckedUpdateManyWithoutAkunInput>
  }

  export type BukuBesarScalarWhereInput = {
    AND?: BukuBesarScalarWhereInput | BukuBesarScalarWhereInput[]
    OR?: BukuBesarScalarWhereInput[]
    NOT?: BukuBesarScalarWhereInput | BukuBesarScalarWhereInput[]
    id?: StringFilter<"BukuBesar"> | string
    id_akun?: StringNullableFilter<"BukuBesar"> | string | null
    id_pesanan_pembelian?: StringNullableFilter<"BukuBesar"> | string | null
    id_hutang?: StringNullableFilter<"BukuBesar"> | string | null
    id_faktur?: StringNullableFilter<"BukuBesar"> | string | null
    nama_buku_besar?: StringFilter<"BukuBesar"> | string
    debet?: FloatFilter<"BukuBesar"> | number
    kredit?: FloatFilter<"BukuBesar"> | number
    saldo?: FloatFilter<"BukuBesar"> | number
    created_at?: DateTimeFilter<"BukuBesar"> | Date | string
  }

  export type JurnalUpsertWithWhereUniqueWithoutAkunInput = {
    where: JurnalWhereUniqueInput
    update: XOR<JurnalUpdateWithoutAkunInput, JurnalUncheckedUpdateWithoutAkunInput>
    create: XOR<JurnalCreateWithoutAkunInput, JurnalUncheckedCreateWithoutAkunInput>
  }

  export type JurnalUpdateWithWhereUniqueWithoutAkunInput = {
    where: JurnalWhereUniqueInput
    data: XOR<JurnalUpdateWithoutAkunInput, JurnalUncheckedUpdateWithoutAkunInput>
  }

  export type JurnalUpdateManyWithWhereWithoutAkunInput = {
    where: JurnalScalarWhereInput
    data: XOR<JurnalUpdateManyMutationInput, JurnalUncheckedUpdateManyWithoutAkunInput>
  }

  export type JurnalScalarWhereInput = {
    AND?: JurnalScalarWhereInput | JurnalScalarWhereInput[]
    OR?: JurnalScalarWhereInput[]
    NOT?: JurnalScalarWhereInput | JurnalScalarWhereInput[]
    id?: StringFilter<"Jurnal"> | string
    id_akun?: StringNullableFilter<"Jurnal"> | string | null
    id_pesanan_pembelian?: StringNullableFilter<"Jurnal"> | string | null
    id_hutang?: StringNullableFilter<"Jurnal"> | string | null
    id_faktur?: StringNullableFilter<"Jurnal"> | string | null
    nama_jurnal_umum?: StringFilter<"Jurnal"> | string
    debet?: FloatFilter<"Jurnal"> | number
    kredit?: FloatFilter<"Jurnal"> | number
    created_at?: DateTimeFilter<"Jurnal"> | Date | string
  }

  export type PesananPembelianUpsertWithWhereUniqueWithoutAkunInput = {
    where: PesananPembelianWhereUniqueInput
    update: XOR<PesananPembelianUpdateWithoutAkunInput, PesananPembelianUncheckedUpdateWithoutAkunInput>
    create: XOR<PesananPembelianCreateWithoutAkunInput, PesananPembelianUncheckedCreateWithoutAkunInput>
  }

  export type PesananPembelianUpdateWithWhereUniqueWithoutAkunInput = {
    where: PesananPembelianWhereUniqueInput
    data: XOR<PesananPembelianUpdateWithoutAkunInput, PesananPembelianUncheckedUpdateWithoutAkunInput>
  }

  export type PesananPembelianUpdateManyWithWhereWithoutAkunInput = {
    where: PesananPembelianScalarWhereInput
    data: XOR<PesananPembelianUpdateManyMutationInput, PesananPembelianUncheckedUpdateManyWithoutAkunInput>
  }

  export type PesananPembelianScalarWhereInput = {
    AND?: PesananPembelianScalarWhereInput | PesananPembelianScalarWhereInput[]
    OR?: PesananPembelianScalarWhereInput[]
    NOT?: PesananPembelianScalarWhereInput | PesananPembelianScalarWhereInput[]
    id?: StringFilter<"PesananPembelian"> | string
    id_akun?: StringNullableFilter<"PesananPembelian"> | string | null
    id_supplier?: StringNullableFilter<"PesananPembelian"> | string | null
    id_permintaan_pembelian?: StringNullableFilter<"PesananPembelian"> | string | null
    invoice?: StringFilter<"PesananPembelian"> | string
    nama_pesanan?: StringFilter<"PesananPembelian"> | string
    total?: IntFilter<"PesananPembelian"> | number
    tipe_pembayaran?: EnumTipePembayaranFilter<"PesananPembelian"> | $Enums.TipePembayaran
    nominal_pembayaran?: IntFilter<"PesananPembelian"> | number
    tanggal_jatuh_tempo?: DateTimeFilter<"PesananPembelian"> | Date | string
    created_at?: DateTimeFilter<"PesananPembelian"> | Date | string
  }

  export type AkunCreateWithoutJurnalInput = {
    id?: string
    kode: string
    nama: string
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besar?: BukuBesarCreateNestedManyWithoutAkunInput
    pesanan_pembelian?: PesananPembelianCreateNestedManyWithoutAkunInput
  }

  export type AkunUncheckedCreateWithoutJurnalInput = {
    id?: string
    kode: string
    nama: string
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutAkunInput
    pesanan_pembelian?: PesananPembelianUncheckedCreateNestedManyWithoutAkunInput
  }

  export type AkunCreateOrConnectWithoutJurnalInput = {
    where: AkunWhereUniqueInput
    create: XOR<AkunCreateWithoutJurnalInput, AkunUncheckedCreateWithoutJurnalInput>
  }

  export type SupplierCreateWithoutJurnalsInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianCreateNestedManyWithoutSupplierInput
    permintaanPembelian?: PermintaanPembelianCreateNestedManyWithoutSupplierInput
    faktur?: FakturCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranCreateNestedManyWithoutSupplierInput
  }

  export type SupplierUncheckedCreateWithoutJurnalsInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarUncheckedCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianUncheckedCreateNestedManyWithoutSupplierInput
    permintaanPembelian?: PermintaanPembelianUncheckedCreateNestedManyWithoutSupplierInput
    faktur?: FakturUncheckedCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutSupplierInput
  }

  export type SupplierCreateOrConnectWithoutJurnalsInput = {
    where: SupplierWhereUniqueInput
    create: XOR<SupplierCreateWithoutJurnalsInput, SupplierUncheckedCreateWithoutJurnalsInput>
  }

  export type PesananPembelianCreateWithoutJurnalInput = {
    id?: string
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutPesanan_pembelianInput
    supplier?: SupplierCreateNestedOneWithoutPesanan_pembelianInput
    permintaan_pembelian?: PermintaanPembelianCreateNestedOneWithoutPesanan_pembelianInput
    buku_besar?: BukuBesarCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianUncheckedCreateWithoutJurnalInput = {
    id?: string
    id_akun?: string | null
    id_supplier?: string | null
    id_permintaan_pembelian?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturUncheckedCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianCreateOrConnectWithoutJurnalInput = {
    where: PesananPembelianWhereUniqueInput
    create: XOR<PesananPembelianCreateWithoutJurnalInput, PesananPembelianUncheckedCreateWithoutJurnalInput>
  }

  export type FakturCreateWithoutJurnalInput = {
    id?: string
    nomor_faktur: string
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutFakturInput
    penerimaan_barang?: PenerimaanBarangCreateNestedOneWithoutFakturInput
    supplier?: SupplierCreateNestedOneWithoutFakturInput
    pembayaran?: PembayaranCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarCreateNestedManyWithoutFakturInput
  }

  export type FakturUncheckedCreateWithoutJurnalInput = {
    id?: string
    nomor_faktur: string
    id_pesanan_pembelian?: string | null
    id_penerimaan_barang?: string | null
    id_supplier?: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutFakturInput
  }

  export type FakturCreateOrConnectWithoutJurnalInput = {
    where: FakturWhereUniqueInput
    create: XOR<FakturCreateWithoutJurnalInput, FakturUncheckedCreateWithoutJurnalInput>
  }

  export type AkunUpsertWithoutJurnalInput = {
    update: XOR<AkunUpdateWithoutJurnalInput, AkunUncheckedUpdateWithoutJurnalInput>
    create: XOR<AkunCreateWithoutJurnalInput, AkunUncheckedCreateWithoutJurnalInput>
    where?: AkunWhereInput
  }

  export type AkunUpdateToOneWithWhereWithoutJurnalInput = {
    where?: AkunWhereInput
    data: XOR<AkunUpdateWithoutJurnalInput, AkunUncheckedUpdateWithoutJurnalInput>
  }

  export type AkunUpdateWithoutJurnalInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    total?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besar?: BukuBesarUpdateManyWithoutAkunNestedInput
    pesanan_pembelian?: PesananPembelianUpdateManyWithoutAkunNestedInput
  }

  export type AkunUncheckedUpdateWithoutJurnalInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    total?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutAkunNestedInput
    pesanan_pembelian?: PesananPembelianUncheckedUpdateManyWithoutAkunNestedInput
  }

  export type SupplierUpsertWithoutJurnalsInput = {
    update: XOR<SupplierUpdateWithoutJurnalsInput, SupplierUncheckedUpdateWithoutJurnalsInput>
    create: XOR<SupplierCreateWithoutJurnalsInput, SupplierUncheckedCreateWithoutJurnalsInput>
    where?: SupplierWhereInput
  }

  export type SupplierUpdateToOneWithWhereWithoutJurnalsInput = {
    where?: SupplierWhereInput
    data: XOR<SupplierUpdateWithoutJurnalsInput, SupplierUncheckedUpdateWithoutJurnalsInput>
  }

  export type SupplierUpdateWithoutJurnalsInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUpdateManyWithoutSupplierNestedInput
    permintaanPembelian?: PermintaanPembelianUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUpdateManyWithoutSupplierNestedInput
  }

  export type SupplierUncheckedUpdateWithoutJurnalsInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUncheckedUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    permintaanPembelian?: PermintaanPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutSupplierNestedInput
  }

  export type PesananPembelianUpsertWithoutJurnalInput = {
    update: XOR<PesananPembelianUpdateWithoutJurnalInput, PesananPembelianUncheckedUpdateWithoutJurnalInput>
    create: XOR<PesananPembelianCreateWithoutJurnalInput, PesananPembelianUncheckedCreateWithoutJurnalInput>
    where?: PesananPembelianWhereInput
  }

  export type PesananPembelianUpdateToOneWithWhereWithoutJurnalInput = {
    where?: PesananPembelianWhereInput
    data: XOR<PesananPembelianUpdateWithoutJurnalInput, PesananPembelianUncheckedUpdateWithoutJurnalInput>
  }

  export type PesananPembelianUpdateWithoutJurnalInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutPesanan_pembelianNestedInput
    supplier?: SupplierUpdateOneWithoutPesanan_pembelianNestedInput
    permintaan_pembelian?: PermintaanPembelianUpdateOneWithoutPesanan_pembelianNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateWithoutJurnalInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    id_permintaan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type FakturUpsertWithoutJurnalInput = {
    update: XOR<FakturUpdateWithoutJurnalInput, FakturUncheckedUpdateWithoutJurnalInput>
    create: XOR<FakturCreateWithoutJurnalInput, FakturUncheckedCreateWithoutJurnalInput>
    where?: FakturWhereInput
  }

  export type FakturUpdateToOneWithWhereWithoutJurnalInput = {
    where?: FakturWhereInput
    data: XOR<FakturUpdateWithoutJurnalInput, FakturUncheckedUpdateWithoutJurnalInput>
  }

  export type FakturUpdateWithoutJurnalInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutFakturNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateOneWithoutFakturNestedInput
    supplier?: SupplierUpdateOneWithoutFakturNestedInput
    pembayaran?: PembayaranUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutFakturNestedInput
  }

  export type FakturUncheckedUpdateWithoutJurnalInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_penerimaan_barang?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pembayaran?: PembayaranUncheckedUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutFakturNestedInput
  }

  export type AkunCreateWithoutBuku_besarInput = {
    id?: string
    kode: string
    nama: string
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    jurnal?: JurnalCreateNestedManyWithoutAkunInput
    pesanan_pembelian?: PesananPembelianCreateNestedManyWithoutAkunInput
  }

  export type AkunUncheckedCreateWithoutBuku_besarInput = {
    id?: string
    kode: string
    nama: string
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    jurnal?: JurnalUncheckedCreateNestedManyWithoutAkunInput
    pesanan_pembelian?: PesananPembelianUncheckedCreateNestedManyWithoutAkunInput
  }

  export type AkunCreateOrConnectWithoutBuku_besarInput = {
    where: AkunWhereUniqueInput
    create: XOR<AkunCreateWithoutBuku_besarInput, AkunUncheckedCreateWithoutBuku_besarInput>
  }

  export type SupplierCreateWithoutBuku_besarsInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    jurnals?: JurnalCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianCreateNestedManyWithoutSupplierInput
    permintaanPembelian?: PermintaanPembelianCreateNestedManyWithoutSupplierInput
    faktur?: FakturCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranCreateNestedManyWithoutSupplierInput
  }

  export type SupplierUncheckedCreateWithoutBuku_besarsInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    jurnals?: JurnalUncheckedCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianUncheckedCreateNestedManyWithoutSupplierInput
    permintaanPembelian?: PermintaanPembelianUncheckedCreateNestedManyWithoutSupplierInput
    faktur?: FakturUncheckedCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutSupplierInput
  }

  export type SupplierCreateOrConnectWithoutBuku_besarsInput = {
    where: SupplierWhereUniqueInput
    create: XOR<SupplierCreateWithoutBuku_besarsInput, SupplierUncheckedCreateWithoutBuku_besarsInput>
  }

  export type PesananPembelianCreateWithoutBuku_besarInput = {
    id?: string
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutPesanan_pembelianInput
    supplier?: SupplierCreateNestedOneWithoutPesanan_pembelianInput
    permintaan_pembelian?: PermintaanPembelianCreateNestedOneWithoutPesanan_pembelianInput
    jurnal?: JurnalCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianUncheckedCreateWithoutBuku_besarInput = {
    id?: string
    id_akun?: string | null
    id_supplier?: string | null
    id_permintaan_pembelian?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    jurnal?: JurnalUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturUncheckedCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianCreateOrConnectWithoutBuku_besarInput = {
    where: PesananPembelianWhereUniqueInput
    create: XOR<PesananPembelianCreateWithoutBuku_besarInput, PesananPembelianUncheckedCreateWithoutBuku_besarInput>
  }

  export type FakturCreateWithoutBuku_besarInput = {
    id?: string
    nomor_faktur: string
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutFakturInput
    penerimaan_barang?: PenerimaanBarangCreateNestedOneWithoutFakturInput
    supplier?: SupplierCreateNestedOneWithoutFakturInput
    pembayaran?: PembayaranCreateNestedManyWithoutFakturInput
    jurnal?: JurnalCreateNestedManyWithoutFakturInput
  }

  export type FakturUncheckedCreateWithoutBuku_besarInput = {
    id?: string
    nomor_faktur: string
    id_pesanan_pembelian?: string | null
    id_penerimaan_barang?: string | null
    id_supplier?: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutFakturInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutFakturInput
  }

  export type FakturCreateOrConnectWithoutBuku_besarInput = {
    where: FakturWhereUniqueInput
    create: XOR<FakturCreateWithoutBuku_besarInput, FakturUncheckedCreateWithoutBuku_besarInput>
  }

  export type AkunUpsertWithoutBuku_besarInput = {
    update: XOR<AkunUpdateWithoutBuku_besarInput, AkunUncheckedUpdateWithoutBuku_besarInput>
    create: XOR<AkunCreateWithoutBuku_besarInput, AkunUncheckedCreateWithoutBuku_besarInput>
    where?: AkunWhereInput
  }

  export type AkunUpdateToOneWithWhereWithoutBuku_besarInput = {
    where?: AkunWhereInput
    data: XOR<AkunUpdateWithoutBuku_besarInput, AkunUncheckedUpdateWithoutBuku_besarInput>
  }

  export type AkunUpdateWithoutBuku_besarInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    total?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    jurnal?: JurnalUpdateManyWithoutAkunNestedInput
    pesanan_pembelian?: PesananPembelianUpdateManyWithoutAkunNestedInput
  }

  export type AkunUncheckedUpdateWithoutBuku_besarInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    total?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    jurnal?: JurnalUncheckedUpdateManyWithoutAkunNestedInput
    pesanan_pembelian?: PesananPembelianUncheckedUpdateManyWithoutAkunNestedInput
  }

  export type SupplierUpsertWithoutBuku_besarsInput = {
    update: XOR<SupplierUpdateWithoutBuku_besarsInput, SupplierUncheckedUpdateWithoutBuku_besarsInput>
    create: XOR<SupplierCreateWithoutBuku_besarsInput, SupplierUncheckedCreateWithoutBuku_besarsInput>
    where?: SupplierWhereInput
  }

  export type SupplierUpdateToOneWithWhereWithoutBuku_besarsInput = {
    where?: SupplierWhereInput
    data: XOR<SupplierUpdateWithoutBuku_besarsInput, SupplierUncheckedUpdateWithoutBuku_besarsInput>
  }

  export type SupplierUpdateWithoutBuku_besarsInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    jurnals?: JurnalUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUpdateManyWithoutSupplierNestedInput
    permintaanPembelian?: PermintaanPembelianUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUpdateManyWithoutSupplierNestedInput
  }

  export type SupplierUncheckedUpdateWithoutBuku_besarsInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    jurnals?: JurnalUncheckedUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    permintaanPembelian?: PermintaanPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutSupplierNestedInput
  }

  export type PesananPembelianUpsertWithoutBuku_besarInput = {
    update: XOR<PesananPembelianUpdateWithoutBuku_besarInput, PesananPembelianUncheckedUpdateWithoutBuku_besarInput>
    create: XOR<PesananPembelianCreateWithoutBuku_besarInput, PesananPembelianUncheckedCreateWithoutBuku_besarInput>
    where?: PesananPembelianWhereInput
  }

  export type PesananPembelianUpdateToOneWithWhereWithoutBuku_besarInput = {
    where?: PesananPembelianWhereInput
    data: XOR<PesananPembelianUpdateWithoutBuku_besarInput, PesananPembelianUncheckedUpdateWithoutBuku_besarInput>
  }

  export type PesananPembelianUpdateWithoutBuku_besarInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutPesanan_pembelianNestedInput
    supplier?: SupplierUpdateOneWithoutPesanan_pembelianNestedInput
    permintaan_pembelian?: PermintaanPembelianUpdateOneWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateWithoutBuku_besarInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    id_permintaan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    jurnal?: JurnalUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type FakturUpsertWithoutBuku_besarInput = {
    update: XOR<FakturUpdateWithoutBuku_besarInput, FakturUncheckedUpdateWithoutBuku_besarInput>
    create: XOR<FakturCreateWithoutBuku_besarInput, FakturUncheckedCreateWithoutBuku_besarInput>
    where?: FakturWhereInput
  }

  export type FakturUpdateToOneWithWhereWithoutBuku_besarInput = {
    where?: FakturWhereInput
    data: XOR<FakturUpdateWithoutBuku_besarInput, FakturUncheckedUpdateWithoutBuku_besarInput>
  }

  export type FakturUpdateWithoutBuku_besarInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutFakturNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateOneWithoutFakturNestedInput
    supplier?: SupplierUpdateOneWithoutFakturNestedInput
    pembayaran?: PembayaranUpdateManyWithoutFakturNestedInput
    jurnal?: JurnalUpdateManyWithoutFakturNestedInput
  }

  export type FakturUncheckedUpdateWithoutBuku_besarInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_penerimaan_barang?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pembayaran?: PembayaranUncheckedUpdateManyWithoutFakturNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutFakturNestedInput
  }

  export type BukuBesarCreateWithoutSuppliersInput = {
    id?: string
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutBuku_besarInput
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutBuku_besarInput
    faktur?: FakturCreateNestedOneWithoutBuku_besarInput
  }

  export type BukuBesarUncheckedCreateWithoutSuppliersInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_faktur?: string | null
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
  }

  export type BukuBesarCreateOrConnectWithoutSuppliersInput = {
    where: BukuBesarWhereUniqueInput
    create: XOR<BukuBesarCreateWithoutSuppliersInput, BukuBesarUncheckedCreateWithoutSuppliersInput>
  }

  export type BukuBesarCreateManySuppliersInputEnvelope = {
    data: BukuBesarCreateManySuppliersInput | BukuBesarCreateManySuppliersInput[]
    skipDuplicates?: boolean
  }

  export type JurnalCreateWithoutSuppliersInput = {
    id?: string
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutJurnalInput
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutJurnalInput
    faktur?: FakturCreateNestedOneWithoutJurnalInput
  }

  export type JurnalUncheckedCreateWithoutSuppliersInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_faktur?: string | null
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
  }

  export type JurnalCreateOrConnectWithoutSuppliersInput = {
    where: JurnalWhereUniqueInput
    create: XOR<JurnalCreateWithoutSuppliersInput, JurnalUncheckedCreateWithoutSuppliersInput>
  }

  export type JurnalCreateManySuppliersInputEnvelope = {
    data: JurnalCreateManySuppliersInput | JurnalCreateManySuppliersInput[]
    skipDuplicates?: boolean
  }

  export type PesananPembelianCreateWithoutSupplierInput = {
    id?: string
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutPesanan_pembelianInput
    permintaan_pembelian?: PermintaanPembelianCreateNestedOneWithoutPesanan_pembelianInput
    buku_besar?: BukuBesarCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianUncheckedCreateWithoutSupplierInput = {
    id?: string
    id_akun?: string | null
    id_permintaan_pembelian?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturUncheckedCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianCreateOrConnectWithoutSupplierInput = {
    where: PesananPembelianWhereUniqueInput
    create: XOR<PesananPembelianCreateWithoutSupplierInput, PesananPembelianUncheckedCreateWithoutSupplierInput>
  }

  export type PesananPembelianCreateManySupplierInputEnvelope = {
    data: PesananPembelianCreateManySupplierInput | PesananPembelianCreateManySupplierInput[]
    skipDuplicates?: boolean
  }

  export type PermintaanPembelianCreateWithoutSupplierInput = {
    id?: string
    nama_produk: string
    harga: number
    qty: number
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    pesanan_pembelian?: PesananPembelianCreateNestedManyWithoutPermintaan_pembelianInput
  }

  export type PermintaanPembelianUncheckedCreateWithoutSupplierInput = {
    id?: string
    nama_produk: string
    harga: number
    qty: number
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    pesanan_pembelian?: PesananPembelianUncheckedCreateNestedManyWithoutPermintaan_pembelianInput
  }

  export type PermintaanPembelianCreateOrConnectWithoutSupplierInput = {
    where: PermintaanPembelianWhereUniqueInput
    create: XOR<PermintaanPembelianCreateWithoutSupplierInput, PermintaanPembelianUncheckedCreateWithoutSupplierInput>
  }

  export type PermintaanPembelianCreateManySupplierInputEnvelope = {
    data: PermintaanPembelianCreateManySupplierInput | PermintaanPembelianCreateManySupplierInput[]
    skipDuplicates?: boolean
  }

  export type FakturCreateWithoutSupplierInput = {
    id?: string
    nomor_faktur: string
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutFakturInput
    penerimaan_barang?: PenerimaanBarangCreateNestedOneWithoutFakturInput
    pembayaran?: PembayaranCreateNestedManyWithoutFakturInput
    jurnal?: JurnalCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarCreateNestedManyWithoutFakturInput
  }

  export type FakturUncheckedCreateWithoutSupplierInput = {
    id?: string
    nomor_faktur: string
    id_pesanan_pembelian?: string | null
    id_penerimaan_barang?: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutFakturInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutFakturInput
  }

  export type FakturCreateOrConnectWithoutSupplierInput = {
    where: FakturWhereUniqueInput
    create: XOR<FakturCreateWithoutSupplierInput, FakturUncheckedCreateWithoutSupplierInput>
  }

  export type FakturCreateManySupplierInputEnvelope = {
    data: FakturCreateManySupplierInput | FakturCreateManySupplierInput[]
    skipDuplicates?: boolean
  }

  export type PembayaranCreateWithoutSupplierInput = {
    id?: string
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutPembayaranInput
    faktur?: FakturCreateNestedOneWithoutPembayaranInput
  }

  export type PembayaranUncheckedCreateWithoutSupplierInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    id_faktur?: string | null
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
  }

  export type PembayaranCreateOrConnectWithoutSupplierInput = {
    where: PembayaranWhereUniqueInput
    create: XOR<PembayaranCreateWithoutSupplierInput, PembayaranUncheckedCreateWithoutSupplierInput>
  }

  export type PembayaranCreateManySupplierInputEnvelope = {
    data: PembayaranCreateManySupplierInput | PembayaranCreateManySupplierInput[]
    skipDuplicates?: boolean
  }

  export type BukuBesarUpsertWithWhereUniqueWithoutSuppliersInput = {
    where: BukuBesarWhereUniqueInput
    update: XOR<BukuBesarUpdateWithoutSuppliersInput, BukuBesarUncheckedUpdateWithoutSuppliersInput>
    create: XOR<BukuBesarCreateWithoutSuppliersInput, BukuBesarUncheckedCreateWithoutSuppliersInput>
  }

  export type BukuBesarUpdateWithWhereUniqueWithoutSuppliersInput = {
    where: BukuBesarWhereUniqueInput
    data: XOR<BukuBesarUpdateWithoutSuppliersInput, BukuBesarUncheckedUpdateWithoutSuppliersInput>
  }

  export type BukuBesarUpdateManyWithWhereWithoutSuppliersInput = {
    where: BukuBesarScalarWhereInput
    data: XOR<BukuBesarUpdateManyMutationInput, BukuBesarUncheckedUpdateManyWithoutSuppliersInput>
  }

  export type JurnalUpsertWithWhereUniqueWithoutSuppliersInput = {
    where: JurnalWhereUniqueInput
    update: XOR<JurnalUpdateWithoutSuppliersInput, JurnalUncheckedUpdateWithoutSuppliersInput>
    create: XOR<JurnalCreateWithoutSuppliersInput, JurnalUncheckedCreateWithoutSuppliersInput>
  }

  export type JurnalUpdateWithWhereUniqueWithoutSuppliersInput = {
    where: JurnalWhereUniqueInput
    data: XOR<JurnalUpdateWithoutSuppliersInput, JurnalUncheckedUpdateWithoutSuppliersInput>
  }

  export type JurnalUpdateManyWithWhereWithoutSuppliersInput = {
    where: JurnalScalarWhereInput
    data: XOR<JurnalUpdateManyMutationInput, JurnalUncheckedUpdateManyWithoutSuppliersInput>
  }

  export type PesananPembelianUpsertWithWhereUniqueWithoutSupplierInput = {
    where: PesananPembelianWhereUniqueInput
    update: XOR<PesananPembelianUpdateWithoutSupplierInput, PesananPembelianUncheckedUpdateWithoutSupplierInput>
    create: XOR<PesananPembelianCreateWithoutSupplierInput, PesananPembelianUncheckedCreateWithoutSupplierInput>
  }

  export type PesananPembelianUpdateWithWhereUniqueWithoutSupplierInput = {
    where: PesananPembelianWhereUniqueInput
    data: XOR<PesananPembelianUpdateWithoutSupplierInput, PesananPembelianUncheckedUpdateWithoutSupplierInput>
  }

  export type PesananPembelianUpdateManyWithWhereWithoutSupplierInput = {
    where: PesananPembelianScalarWhereInput
    data: XOR<PesananPembelianUpdateManyMutationInput, PesananPembelianUncheckedUpdateManyWithoutSupplierInput>
  }

  export type PermintaanPembelianUpsertWithWhereUniqueWithoutSupplierInput = {
    where: PermintaanPembelianWhereUniqueInput
    update: XOR<PermintaanPembelianUpdateWithoutSupplierInput, PermintaanPembelianUncheckedUpdateWithoutSupplierInput>
    create: XOR<PermintaanPembelianCreateWithoutSupplierInput, PermintaanPembelianUncheckedCreateWithoutSupplierInput>
  }

  export type PermintaanPembelianUpdateWithWhereUniqueWithoutSupplierInput = {
    where: PermintaanPembelianWhereUniqueInput
    data: XOR<PermintaanPembelianUpdateWithoutSupplierInput, PermintaanPembelianUncheckedUpdateWithoutSupplierInput>
  }

  export type PermintaanPembelianUpdateManyWithWhereWithoutSupplierInput = {
    where: PermintaanPembelianScalarWhereInput
    data: XOR<PermintaanPembelianUpdateManyMutationInput, PermintaanPembelianUncheckedUpdateManyWithoutSupplierInput>
  }

  export type PermintaanPembelianScalarWhereInput = {
    AND?: PermintaanPembelianScalarWhereInput | PermintaanPembelianScalarWhereInput[]
    OR?: PermintaanPembelianScalarWhereInput[]
    NOT?: PermintaanPembelianScalarWhereInput | PermintaanPembelianScalarWhereInput[]
    id?: StringFilter<"PermintaanPembelian"> | string
    nama_produk?: StringFilter<"PermintaanPembelian"> | string
    harga?: IntFilter<"PermintaanPembelian"> | number
    qty?: IntFilter<"PermintaanPembelian"> | number
    total?: IntFilter<"PermintaanPembelian"> | number
    id_supplier?: StringNullableFilter<"PermintaanPembelian"> | string | null
    created_at?: DateTimeFilter<"PermintaanPembelian"> | Date | string
    deleted_at?: DateTimeNullableFilter<"PermintaanPembelian"> | Date | string | null
  }

  export type FakturUpsertWithWhereUniqueWithoutSupplierInput = {
    where: FakturWhereUniqueInput
    update: XOR<FakturUpdateWithoutSupplierInput, FakturUncheckedUpdateWithoutSupplierInput>
    create: XOR<FakturCreateWithoutSupplierInput, FakturUncheckedCreateWithoutSupplierInput>
  }

  export type FakturUpdateWithWhereUniqueWithoutSupplierInput = {
    where: FakturWhereUniqueInput
    data: XOR<FakturUpdateWithoutSupplierInput, FakturUncheckedUpdateWithoutSupplierInput>
  }

  export type FakturUpdateManyWithWhereWithoutSupplierInput = {
    where: FakturScalarWhereInput
    data: XOR<FakturUpdateManyMutationInput, FakturUncheckedUpdateManyWithoutSupplierInput>
  }

  export type FakturScalarWhereInput = {
    AND?: FakturScalarWhereInput | FakturScalarWhereInput[]
    OR?: FakturScalarWhereInput[]
    NOT?: FakturScalarWhereInput | FakturScalarWhereInput[]
    id?: StringFilter<"Faktur"> | string
    nomor_faktur?: StringFilter<"Faktur"> | string
    id_pesanan_pembelian?: StringNullableFilter<"Faktur"> | string | null
    id_penerimaan_barang?: StringNullableFilter<"Faktur"> | string | null
    id_supplier?: StringNullableFilter<"Faktur"> | string | null
    total_tagihan?: FloatFilter<"Faktur"> | number
    status_faktur?: EnumStatusFakturFilter<"Faktur"> | $Enums.StatusFaktur
    created_at?: DateTimeFilter<"Faktur"> | Date | string
  }

  export type PembayaranUpsertWithWhereUniqueWithoutSupplierInput = {
    where: PembayaranWhereUniqueInput
    update: XOR<PembayaranUpdateWithoutSupplierInput, PembayaranUncheckedUpdateWithoutSupplierInput>
    create: XOR<PembayaranCreateWithoutSupplierInput, PembayaranUncheckedCreateWithoutSupplierInput>
  }

  export type PembayaranUpdateWithWhereUniqueWithoutSupplierInput = {
    where: PembayaranWhereUniqueInput
    data: XOR<PembayaranUpdateWithoutSupplierInput, PembayaranUncheckedUpdateWithoutSupplierInput>
  }

  export type PembayaranUpdateManyWithWhereWithoutSupplierInput = {
    where: PembayaranScalarWhereInput
    data: XOR<PembayaranUpdateManyMutationInput, PembayaranUncheckedUpdateManyWithoutSupplierInput>
  }

  export type PembayaranScalarWhereInput = {
    AND?: PembayaranScalarWhereInput | PembayaranScalarWhereInput[]
    OR?: PembayaranScalarWhereInput[]
    NOT?: PembayaranScalarWhereInput | PembayaranScalarWhereInput[]
    id?: StringFilter<"Pembayaran"> | string
    id_pesanan_pembelian?: StringNullableFilter<"Pembayaran"> | string | null
    id_faktur?: StringNullableFilter<"Pembayaran"> | string | null
    id_supplier?: StringNullableFilter<"Pembayaran"> | string | null
    invoice_pembayaran_hutang?: StringFilter<"Pembayaran"> | string
    nama_pembayaran_hutang?: StringFilter<"Pembayaran"> | string
    nominal_pembayaran_hutang?: FloatFilter<"Pembayaran"> | number
    created_at?: DateTimeFilter<"Pembayaran"> | Date | string
  }

  export type PesananPembelianCreateWithoutPermintaan_pembelianInput = {
    id?: string
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutPesanan_pembelianInput
    supplier?: SupplierCreateNestedOneWithoutPesanan_pembelianInput
    buku_besar?: BukuBesarCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianUncheckedCreateWithoutPermintaan_pembelianInput = {
    id?: string
    id_akun?: string | null
    id_supplier?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturUncheckedCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianCreateOrConnectWithoutPermintaan_pembelianInput = {
    where: PesananPembelianWhereUniqueInput
    create: XOR<PesananPembelianCreateWithoutPermintaan_pembelianInput, PesananPembelianUncheckedCreateWithoutPermintaan_pembelianInput>
  }

  export type PesananPembelianCreateManyPermintaan_pembelianInputEnvelope = {
    data: PesananPembelianCreateManyPermintaan_pembelianInput | PesananPembelianCreateManyPermintaan_pembelianInput[]
    skipDuplicates?: boolean
  }

  export type SupplierCreateWithoutPermintaanPembelianInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarCreateNestedManyWithoutSuppliersInput
    jurnals?: JurnalCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianCreateNestedManyWithoutSupplierInput
    faktur?: FakturCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranCreateNestedManyWithoutSupplierInput
  }

  export type SupplierUncheckedCreateWithoutPermintaanPembelianInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarUncheckedCreateNestedManyWithoutSuppliersInput
    jurnals?: JurnalUncheckedCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianUncheckedCreateNestedManyWithoutSupplierInput
    faktur?: FakturUncheckedCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutSupplierInput
  }

  export type SupplierCreateOrConnectWithoutPermintaanPembelianInput = {
    where: SupplierWhereUniqueInput
    create: XOR<SupplierCreateWithoutPermintaanPembelianInput, SupplierUncheckedCreateWithoutPermintaanPembelianInput>
  }

  export type PesananPembelianUpsertWithWhereUniqueWithoutPermintaan_pembelianInput = {
    where: PesananPembelianWhereUniqueInput
    update: XOR<PesananPembelianUpdateWithoutPermintaan_pembelianInput, PesananPembelianUncheckedUpdateWithoutPermintaan_pembelianInput>
    create: XOR<PesananPembelianCreateWithoutPermintaan_pembelianInput, PesananPembelianUncheckedCreateWithoutPermintaan_pembelianInput>
  }

  export type PesananPembelianUpdateWithWhereUniqueWithoutPermintaan_pembelianInput = {
    where: PesananPembelianWhereUniqueInput
    data: XOR<PesananPembelianUpdateWithoutPermintaan_pembelianInput, PesananPembelianUncheckedUpdateWithoutPermintaan_pembelianInput>
  }

  export type PesananPembelianUpdateManyWithWhereWithoutPermintaan_pembelianInput = {
    where: PesananPembelianScalarWhereInput
    data: XOR<PesananPembelianUpdateManyMutationInput, PesananPembelianUncheckedUpdateManyWithoutPermintaan_pembelianInput>
  }

  export type SupplierUpsertWithoutPermintaanPembelianInput = {
    update: XOR<SupplierUpdateWithoutPermintaanPembelianInput, SupplierUncheckedUpdateWithoutPermintaanPembelianInput>
    create: XOR<SupplierCreateWithoutPermintaanPembelianInput, SupplierUncheckedCreateWithoutPermintaanPembelianInput>
    where?: SupplierWhereInput
  }

  export type SupplierUpdateToOneWithWhereWithoutPermintaanPembelianInput = {
    where?: SupplierWhereInput
    data: XOR<SupplierUpdateWithoutPermintaanPembelianInput, SupplierUncheckedUpdateWithoutPermintaanPembelianInput>
  }

  export type SupplierUpdateWithoutPermintaanPembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUpdateManyWithoutSuppliersNestedInput
    jurnals?: JurnalUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUpdateManyWithoutSupplierNestedInput
  }

  export type SupplierUncheckedUpdateWithoutPermintaanPembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUncheckedUpdateManyWithoutSuppliersNestedInput
    jurnals?: JurnalUncheckedUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutSupplierNestedInput
  }

  export type AkunCreateWithoutPesanan_pembelianInput = {
    id?: string
    kode: string
    nama: string
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besar?: BukuBesarCreateNestedManyWithoutAkunInput
    jurnal?: JurnalCreateNestedManyWithoutAkunInput
  }

  export type AkunUncheckedCreateWithoutPesanan_pembelianInput = {
    id?: string
    kode: string
    nama: string
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutAkunInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutAkunInput
  }

  export type AkunCreateOrConnectWithoutPesanan_pembelianInput = {
    where: AkunWhereUniqueInput
    create: XOR<AkunCreateWithoutPesanan_pembelianInput, AkunUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type SupplierCreateWithoutPesanan_pembelianInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarCreateNestedManyWithoutSuppliersInput
    jurnals?: JurnalCreateNestedManyWithoutSuppliersInput
    permintaanPembelian?: PermintaanPembelianCreateNestedManyWithoutSupplierInput
    faktur?: FakturCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranCreateNestedManyWithoutSupplierInput
  }

  export type SupplierUncheckedCreateWithoutPesanan_pembelianInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarUncheckedCreateNestedManyWithoutSuppliersInput
    jurnals?: JurnalUncheckedCreateNestedManyWithoutSuppliersInput
    permintaanPembelian?: PermintaanPembelianUncheckedCreateNestedManyWithoutSupplierInput
    faktur?: FakturUncheckedCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutSupplierInput
  }

  export type SupplierCreateOrConnectWithoutPesanan_pembelianInput = {
    where: SupplierWhereUniqueInput
    create: XOR<SupplierCreateWithoutPesanan_pembelianInput, SupplierUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type PermintaanPembelianCreateWithoutPesanan_pembelianInput = {
    id?: string
    nama_produk: string
    harga: number
    qty: number
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    supplier?: SupplierCreateNestedOneWithoutPermintaanPembelianInput
  }

  export type PermintaanPembelianUncheckedCreateWithoutPesanan_pembelianInput = {
    id?: string
    nama_produk: string
    harga: number
    qty: number
    total: number
    id_supplier?: string | null
    created_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type PermintaanPembelianCreateOrConnectWithoutPesanan_pembelianInput = {
    where: PermintaanPembelianWhereUniqueInput
    create: XOR<PermintaanPembelianCreateWithoutPesanan_pembelianInput, PermintaanPembelianUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type BukuBesarCreateWithoutPesanan_pembelianInput = {
    id?: string
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutBuku_besarInput
    suppliers?: SupplierCreateNestedOneWithoutBuku_besarsInput
    faktur?: FakturCreateNestedOneWithoutBuku_besarInput
  }

  export type BukuBesarUncheckedCreateWithoutPesanan_pembelianInput = {
    id?: string
    id_akun?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
  }

  export type BukuBesarCreateOrConnectWithoutPesanan_pembelianInput = {
    where: BukuBesarWhereUniqueInput
    create: XOR<BukuBesarCreateWithoutPesanan_pembelianInput, BukuBesarUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type BukuBesarCreateManyPesanan_pembelianInputEnvelope = {
    data: BukuBesarCreateManyPesanan_pembelianInput | BukuBesarCreateManyPesanan_pembelianInput[]
    skipDuplicates?: boolean
  }

  export type JurnalCreateWithoutPesanan_pembelianInput = {
    id?: string
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutJurnalInput
    suppliers?: SupplierCreateNestedOneWithoutJurnalsInput
    faktur?: FakturCreateNestedOneWithoutJurnalInput
  }

  export type JurnalUncheckedCreateWithoutPesanan_pembelianInput = {
    id?: string
    id_akun?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
  }

  export type JurnalCreateOrConnectWithoutPesanan_pembelianInput = {
    where: JurnalWhereUniqueInput
    create: XOR<JurnalCreateWithoutPesanan_pembelianInput, JurnalUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type JurnalCreateManyPesanan_pembelianInputEnvelope = {
    data: JurnalCreateManyPesanan_pembelianInput | JurnalCreateManyPesanan_pembelianInput[]
    skipDuplicates?: boolean
  }

  export type PembayaranCreateWithoutPesanan_pembelianInput = {
    id?: string
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
    faktur?: FakturCreateNestedOneWithoutPembayaranInput
    supplier?: SupplierCreateNestedOneWithoutPembayaranInput
  }

  export type PembayaranUncheckedCreateWithoutPesanan_pembelianInput = {
    id?: string
    id_faktur?: string | null
    id_supplier?: string | null
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
  }

  export type PembayaranCreateOrConnectWithoutPesanan_pembelianInput = {
    where: PembayaranWhereUniqueInput
    create: XOR<PembayaranCreateWithoutPesanan_pembelianInput, PembayaranUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type PembayaranCreateManyPesanan_pembelianInputEnvelope = {
    data: PembayaranCreateManyPesanan_pembelianInput | PembayaranCreateManyPesanan_pembelianInput[]
    skipDuplicates?: boolean
  }

  export type PenerimaanBarangCreateWithoutPesanan_pembelianInput = {
    id?: string
    tanggal_penerimaan: Date | string
    invoice_no: string
    nama_produk: string
    kuantitas: number
    status_pembayaran: $Enums.TipePembayaran
    created_at?: Date | string
    faktur?: FakturCreateNestedManyWithoutPenerimaan_barangInput
  }

  export type PenerimaanBarangUncheckedCreateWithoutPesanan_pembelianInput = {
    id?: string
    tanggal_penerimaan: Date | string
    invoice_no: string
    nama_produk: string
    kuantitas: number
    status_pembayaran: $Enums.TipePembayaran
    created_at?: Date | string
    faktur?: FakturUncheckedCreateNestedManyWithoutPenerimaan_barangInput
  }

  export type PenerimaanBarangCreateOrConnectWithoutPesanan_pembelianInput = {
    where: PenerimaanBarangWhereUniqueInput
    create: XOR<PenerimaanBarangCreateWithoutPesanan_pembelianInput, PenerimaanBarangUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type PenerimaanBarangCreateManyPesanan_pembelianInputEnvelope = {
    data: PenerimaanBarangCreateManyPesanan_pembelianInput | PenerimaanBarangCreateManyPesanan_pembelianInput[]
    skipDuplicates?: boolean
  }

  export type FakturCreateWithoutPesanan_pembelianInput = {
    id?: string
    nomor_faktur: string
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    penerimaan_barang?: PenerimaanBarangCreateNestedOneWithoutFakturInput
    supplier?: SupplierCreateNestedOneWithoutFakturInput
    pembayaran?: PembayaranCreateNestedManyWithoutFakturInput
    jurnal?: JurnalCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarCreateNestedManyWithoutFakturInput
  }

  export type FakturUncheckedCreateWithoutPesanan_pembelianInput = {
    id?: string
    nomor_faktur: string
    id_penerimaan_barang?: string | null
    id_supplier?: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutFakturInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutFakturInput
  }

  export type FakturCreateOrConnectWithoutPesanan_pembelianInput = {
    where: FakturWhereUniqueInput
    create: XOR<FakturCreateWithoutPesanan_pembelianInput, FakturUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type FakturCreateManyPesanan_pembelianInputEnvelope = {
    data: FakturCreateManyPesanan_pembelianInput | FakturCreateManyPesanan_pembelianInput[]
    skipDuplicates?: boolean
  }

  export type AkunUpsertWithoutPesanan_pembelianInput = {
    update: XOR<AkunUpdateWithoutPesanan_pembelianInput, AkunUncheckedUpdateWithoutPesanan_pembelianInput>
    create: XOR<AkunCreateWithoutPesanan_pembelianInput, AkunUncheckedCreateWithoutPesanan_pembelianInput>
    where?: AkunWhereInput
  }

  export type AkunUpdateToOneWithWhereWithoutPesanan_pembelianInput = {
    where?: AkunWhereInput
    data: XOR<AkunUpdateWithoutPesanan_pembelianInput, AkunUncheckedUpdateWithoutPesanan_pembelianInput>
  }

  export type AkunUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    total?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besar?: BukuBesarUpdateManyWithoutAkunNestedInput
    jurnal?: JurnalUpdateManyWithoutAkunNestedInput
  }

  export type AkunUncheckedUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    total?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutAkunNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutAkunNestedInput
  }

  export type SupplierUpsertWithoutPesanan_pembelianInput = {
    update: XOR<SupplierUpdateWithoutPesanan_pembelianInput, SupplierUncheckedUpdateWithoutPesanan_pembelianInput>
    create: XOR<SupplierCreateWithoutPesanan_pembelianInput, SupplierUncheckedCreateWithoutPesanan_pembelianInput>
    where?: SupplierWhereInput
  }

  export type SupplierUpdateToOneWithWhereWithoutPesanan_pembelianInput = {
    where?: SupplierWhereInput
    data: XOR<SupplierUpdateWithoutPesanan_pembelianInput, SupplierUncheckedUpdateWithoutPesanan_pembelianInput>
  }

  export type SupplierUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUpdateManyWithoutSuppliersNestedInput
    jurnals?: JurnalUpdateManyWithoutSuppliersNestedInput
    permintaanPembelian?: PermintaanPembelianUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUpdateManyWithoutSupplierNestedInput
  }

  export type SupplierUncheckedUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUncheckedUpdateManyWithoutSuppliersNestedInput
    jurnals?: JurnalUncheckedUpdateManyWithoutSuppliersNestedInput
    permintaanPembelian?: PermintaanPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutSupplierNestedInput
  }

  export type PermintaanPembelianUpsertWithoutPesanan_pembelianInput = {
    update: XOR<PermintaanPembelianUpdateWithoutPesanan_pembelianInput, PermintaanPembelianUncheckedUpdateWithoutPesanan_pembelianInput>
    create: XOR<PermintaanPembelianCreateWithoutPesanan_pembelianInput, PermintaanPembelianUncheckedCreateWithoutPesanan_pembelianInput>
    where?: PermintaanPembelianWhereInput
  }

  export type PermintaanPembelianUpdateToOneWithWhereWithoutPesanan_pembelianInput = {
    where?: PermintaanPembelianWhereInput
    data: XOR<PermintaanPembelianUpdateWithoutPesanan_pembelianInput, PermintaanPembelianUncheckedUpdateWithoutPesanan_pembelianInput>
  }

  export type PermintaanPembelianUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    qty?: IntFieldUpdateOperationsInput | number
    total?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    supplier?: SupplierUpdateOneWithoutPermintaanPembelianNestedInput
  }

  export type PermintaanPembelianUncheckedUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    qty?: IntFieldUpdateOperationsInput | number
    total?: IntFieldUpdateOperationsInput | number
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type BukuBesarUpsertWithWhereUniqueWithoutPesanan_pembelianInput = {
    where: BukuBesarWhereUniqueInput
    update: XOR<BukuBesarUpdateWithoutPesanan_pembelianInput, BukuBesarUncheckedUpdateWithoutPesanan_pembelianInput>
    create: XOR<BukuBesarCreateWithoutPesanan_pembelianInput, BukuBesarUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type BukuBesarUpdateWithWhereUniqueWithoutPesanan_pembelianInput = {
    where: BukuBesarWhereUniqueInput
    data: XOR<BukuBesarUpdateWithoutPesanan_pembelianInput, BukuBesarUncheckedUpdateWithoutPesanan_pembelianInput>
  }

  export type BukuBesarUpdateManyWithWhereWithoutPesanan_pembelianInput = {
    where: BukuBesarScalarWhereInput
    data: XOR<BukuBesarUpdateManyMutationInput, BukuBesarUncheckedUpdateManyWithoutPesanan_pembelianInput>
  }

  export type JurnalUpsertWithWhereUniqueWithoutPesanan_pembelianInput = {
    where: JurnalWhereUniqueInput
    update: XOR<JurnalUpdateWithoutPesanan_pembelianInput, JurnalUncheckedUpdateWithoutPesanan_pembelianInput>
    create: XOR<JurnalCreateWithoutPesanan_pembelianInput, JurnalUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type JurnalUpdateWithWhereUniqueWithoutPesanan_pembelianInput = {
    where: JurnalWhereUniqueInput
    data: XOR<JurnalUpdateWithoutPesanan_pembelianInput, JurnalUncheckedUpdateWithoutPesanan_pembelianInput>
  }

  export type JurnalUpdateManyWithWhereWithoutPesanan_pembelianInput = {
    where: JurnalScalarWhereInput
    data: XOR<JurnalUpdateManyMutationInput, JurnalUncheckedUpdateManyWithoutPesanan_pembelianInput>
  }

  export type PembayaranUpsertWithWhereUniqueWithoutPesanan_pembelianInput = {
    where: PembayaranWhereUniqueInput
    update: XOR<PembayaranUpdateWithoutPesanan_pembelianInput, PembayaranUncheckedUpdateWithoutPesanan_pembelianInput>
    create: XOR<PembayaranCreateWithoutPesanan_pembelianInput, PembayaranUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type PembayaranUpdateWithWhereUniqueWithoutPesanan_pembelianInput = {
    where: PembayaranWhereUniqueInput
    data: XOR<PembayaranUpdateWithoutPesanan_pembelianInput, PembayaranUncheckedUpdateWithoutPesanan_pembelianInput>
  }

  export type PembayaranUpdateManyWithWhereWithoutPesanan_pembelianInput = {
    where: PembayaranScalarWhereInput
    data: XOR<PembayaranUpdateManyMutationInput, PembayaranUncheckedUpdateManyWithoutPesanan_pembelianInput>
  }

  export type PenerimaanBarangUpsertWithWhereUniqueWithoutPesanan_pembelianInput = {
    where: PenerimaanBarangWhereUniqueInput
    update: XOR<PenerimaanBarangUpdateWithoutPesanan_pembelianInput, PenerimaanBarangUncheckedUpdateWithoutPesanan_pembelianInput>
    create: XOR<PenerimaanBarangCreateWithoutPesanan_pembelianInput, PenerimaanBarangUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type PenerimaanBarangUpdateWithWhereUniqueWithoutPesanan_pembelianInput = {
    where: PenerimaanBarangWhereUniqueInput
    data: XOR<PenerimaanBarangUpdateWithoutPesanan_pembelianInput, PenerimaanBarangUncheckedUpdateWithoutPesanan_pembelianInput>
  }

  export type PenerimaanBarangUpdateManyWithWhereWithoutPesanan_pembelianInput = {
    where: PenerimaanBarangScalarWhereInput
    data: XOR<PenerimaanBarangUpdateManyMutationInput, PenerimaanBarangUncheckedUpdateManyWithoutPesanan_pembelianInput>
  }

  export type PenerimaanBarangScalarWhereInput = {
    AND?: PenerimaanBarangScalarWhereInput | PenerimaanBarangScalarWhereInput[]
    OR?: PenerimaanBarangScalarWhereInput[]
    NOT?: PenerimaanBarangScalarWhereInput | PenerimaanBarangScalarWhereInput[]
    id?: StringFilter<"PenerimaanBarang"> | string
    id_pesanan_pembelian?: StringNullableFilter<"PenerimaanBarang"> | string | null
    tanggal_penerimaan?: DateTimeFilter<"PenerimaanBarang"> | Date | string
    invoice_no?: StringFilter<"PenerimaanBarang"> | string
    nama_produk?: StringFilter<"PenerimaanBarang"> | string
    kuantitas?: IntFilter<"PenerimaanBarang"> | number
    status_pembayaran?: EnumTipePembayaranFilter<"PenerimaanBarang"> | $Enums.TipePembayaran
    created_at?: DateTimeFilter<"PenerimaanBarang"> | Date | string
  }

  export type FakturUpsertWithWhereUniqueWithoutPesanan_pembelianInput = {
    where: FakturWhereUniqueInput
    update: XOR<FakturUpdateWithoutPesanan_pembelianInput, FakturUncheckedUpdateWithoutPesanan_pembelianInput>
    create: XOR<FakturCreateWithoutPesanan_pembelianInput, FakturUncheckedCreateWithoutPesanan_pembelianInput>
  }

  export type FakturUpdateWithWhereUniqueWithoutPesanan_pembelianInput = {
    where: FakturWhereUniqueInput
    data: XOR<FakturUpdateWithoutPesanan_pembelianInput, FakturUncheckedUpdateWithoutPesanan_pembelianInput>
  }

  export type FakturUpdateManyWithWhereWithoutPesanan_pembelianInput = {
    where: FakturScalarWhereInput
    data: XOR<FakturUpdateManyMutationInput, FakturUncheckedUpdateManyWithoutPesanan_pembelianInput>
  }

  export type PesananPembelianCreateWithoutPenerimaan_barangInput = {
    id?: string
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutPesanan_pembelianInput
    supplier?: SupplierCreateNestedOneWithoutPesanan_pembelianInput
    permintaan_pembelian?: PermintaanPembelianCreateNestedOneWithoutPesanan_pembelianInput
    buku_besar?: BukuBesarCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianUncheckedCreateWithoutPenerimaan_barangInput = {
    id?: string
    id_akun?: string | null
    id_supplier?: string | null
    id_permintaan_pembelian?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturUncheckedCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianCreateOrConnectWithoutPenerimaan_barangInput = {
    where: PesananPembelianWhereUniqueInput
    create: XOR<PesananPembelianCreateWithoutPenerimaan_barangInput, PesananPembelianUncheckedCreateWithoutPenerimaan_barangInput>
  }

  export type FakturCreateWithoutPenerimaan_barangInput = {
    id?: string
    nomor_faktur: string
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutFakturInput
    supplier?: SupplierCreateNestedOneWithoutFakturInput
    pembayaran?: PembayaranCreateNestedManyWithoutFakturInput
    jurnal?: JurnalCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarCreateNestedManyWithoutFakturInput
  }

  export type FakturUncheckedCreateWithoutPenerimaan_barangInput = {
    id?: string
    nomor_faktur: string
    id_pesanan_pembelian?: string | null
    id_supplier?: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutFakturInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutFakturInput
  }

  export type FakturCreateOrConnectWithoutPenerimaan_barangInput = {
    where: FakturWhereUniqueInput
    create: XOR<FakturCreateWithoutPenerimaan_barangInput, FakturUncheckedCreateWithoutPenerimaan_barangInput>
  }

  export type FakturCreateManyPenerimaan_barangInputEnvelope = {
    data: FakturCreateManyPenerimaan_barangInput | FakturCreateManyPenerimaan_barangInput[]
    skipDuplicates?: boolean
  }

  export type PesananPembelianUpsertWithoutPenerimaan_barangInput = {
    update: XOR<PesananPembelianUpdateWithoutPenerimaan_barangInput, PesananPembelianUncheckedUpdateWithoutPenerimaan_barangInput>
    create: XOR<PesananPembelianCreateWithoutPenerimaan_barangInput, PesananPembelianUncheckedCreateWithoutPenerimaan_barangInput>
    where?: PesananPembelianWhereInput
  }

  export type PesananPembelianUpdateToOneWithWhereWithoutPenerimaan_barangInput = {
    where?: PesananPembelianWhereInput
    data: XOR<PesananPembelianUpdateWithoutPenerimaan_barangInput, PesananPembelianUncheckedUpdateWithoutPenerimaan_barangInput>
  }

  export type PesananPembelianUpdateWithoutPenerimaan_barangInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutPesanan_pembelianNestedInput
    supplier?: SupplierUpdateOneWithoutPesanan_pembelianNestedInput
    permintaan_pembelian?: PermintaanPembelianUpdateOneWithoutPesanan_pembelianNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateWithoutPenerimaan_barangInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    id_permintaan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type FakturUpsertWithWhereUniqueWithoutPenerimaan_barangInput = {
    where: FakturWhereUniqueInput
    update: XOR<FakturUpdateWithoutPenerimaan_barangInput, FakturUncheckedUpdateWithoutPenerimaan_barangInput>
    create: XOR<FakturCreateWithoutPenerimaan_barangInput, FakturUncheckedCreateWithoutPenerimaan_barangInput>
  }

  export type FakturUpdateWithWhereUniqueWithoutPenerimaan_barangInput = {
    where: FakturWhereUniqueInput
    data: XOR<FakturUpdateWithoutPenerimaan_barangInput, FakturUncheckedUpdateWithoutPenerimaan_barangInput>
  }

  export type FakturUpdateManyWithWhereWithoutPenerimaan_barangInput = {
    where: FakturScalarWhereInput
    data: XOR<FakturUpdateManyMutationInput, FakturUncheckedUpdateManyWithoutPenerimaan_barangInput>
  }

  export type PesananPembelianCreateWithoutFakturInput = {
    id?: string
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutPesanan_pembelianInput
    supplier?: SupplierCreateNestedOneWithoutPesanan_pembelianInput
    permintaan_pembelian?: PermintaanPembelianCreateNestedOneWithoutPesanan_pembelianInput
    buku_besar?: BukuBesarCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianUncheckedCreateWithoutFakturInput = {
    id?: string
    id_akun?: string | null
    id_supplier?: string | null
    id_permintaan_pembelian?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangUncheckedCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianCreateOrConnectWithoutFakturInput = {
    where: PesananPembelianWhereUniqueInput
    create: XOR<PesananPembelianCreateWithoutFakturInput, PesananPembelianUncheckedCreateWithoutFakturInput>
  }

  export type PenerimaanBarangCreateWithoutFakturInput = {
    id?: string
    tanggal_penerimaan: Date | string
    invoice_no: string
    nama_produk: string
    kuantitas: number
    status_pembayaran: $Enums.TipePembayaran
    created_at?: Date | string
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutPenerimaan_barangInput
  }

  export type PenerimaanBarangUncheckedCreateWithoutFakturInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    tanggal_penerimaan: Date | string
    invoice_no: string
    nama_produk: string
    kuantitas: number
    status_pembayaran: $Enums.TipePembayaran
    created_at?: Date | string
  }

  export type PenerimaanBarangCreateOrConnectWithoutFakturInput = {
    where: PenerimaanBarangWhereUniqueInput
    create: XOR<PenerimaanBarangCreateWithoutFakturInput, PenerimaanBarangUncheckedCreateWithoutFakturInput>
  }

  export type SupplierCreateWithoutFakturInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarCreateNestedManyWithoutSuppliersInput
    jurnals?: JurnalCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianCreateNestedManyWithoutSupplierInput
    permintaanPembelian?: PermintaanPembelianCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranCreateNestedManyWithoutSupplierInput
  }

  export type SupplierUncheckedCreateWithoutFakturInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarUncheckedCreateNestedManyWithoutSuppliersInput
    jurnals?: JurnalUncheckedCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianUncheckedCreateNestedManyWithoutSupplierInput
    permintaanPembelian?: PermintaanPembelianUncheckedCreateNestedManyWithoutSupplierInput
    pembayaran?: PembayaranUncheckedCreateNestedManyWithoutSupplierInput
  }

  export type SupplierCreateOrConnectWithoutFakturInput = {
    where: SupplierWhereUniqueInput
    create: XOR<SupplierCreateWithoutFakturInput, SupplierUncheckedCreateWithoutFakturInput>
  }

  export type PembayaranCreateWithoutFakturInput = {
    id?: string
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutPembayaranInput
    supplier?: SupplierCreateNestedOneWithoutPembayaranInput
  }

  export type PembayaranUncheckedCreateWithoutFakturInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    id_supplier?: string | null
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
  }

  export type PembayaranCreateOrConnectWithoutFakturInput = {
    where: PembayaranWhereUniqueInput
    create: XOR<PembayaranCreateWithoutFakturInput, PembayaranUncheckedCreateWithoutFakturInput>
  }

  export type PembayaranCreateManyFakturInputEnvelope = {
    data: PembayaranCreateManyFakturInput | PembayaranCreateManyFakturInput[]
    skipDuplicates?: boolean
  }

  export type JurnalCreateWithoutFakturInput = {
    id?: string
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutJurnalInput
    suppliers?: SupplierCreateNestedOneWithoutJurnalsInput
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutJurnalInput
  }

  export type JurnalUncheckedCreateWithoutFakturInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
  }

  export type JurnalCreateOrConnectWithoutFakturInput = {
    where: JurnalWhereUniqueInput
    create: XOR<JurnalCreateWithoutFakturInput, JurnalUncheckedCreateWithoutFakturInput>
  }

  export type JurnalCreateManyFakturInputEnvelope = {
    data: JurnalCreateManyFakturInput | JurnalCreateManyFakturInput[]
    skipDuplicates?: boolean
  }

  export type BukuBesarCreateWithoutFakturInput = {
    id?: string
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutBuku_besarInput
    suppliers?: SupplierCreateNestedOneWithoutBuku_besarsInput
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutBuku_besarInput
  }

  export type BukuBesarUncheckedCreateWithoutFakturInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
  }

  export type BukuBesarCreateOrConnectWithoutFakturInput = {
    where: BukuBesarWhereUniqueInput
    create: XOR<BukuBesarCreateWithoutFakturInput, BukuBesarUncheckedCreateWithoutFakturInput>
  }

  export type BukuBesarCreateManyFakturInputEnvelope = {
    data: BukuBesarCreateManyFakturInput | BukuBesarCreateManyFakturInput[]
    skipDuplicates?: boolean
  }

  export type PesananPembelianUpsertWithoutFakturInput = {
    update: XOR<PesananPembelianUpdateWithoutFakturInput, PesananPembelianUncheckedUpdateWithoutFakturInput>
    create: XOR<PesananPembelianCreateWithoutFakturInput, PesananPembelianUncheckedCreateWithoutFakturInput>
    where?: PesananPembelianWhereInput
  }

  export type PesananPembelianUpdateToOneWithWhereWithoutFakturInput = {
    where?: PesananPembelianWhereInput
    data: XOR<PesananPembelianUpdateWithoutFakturInput, PesananPembelianUncheckedUpdateWithoutFakturInput>
  }

  export type PesananPembelianUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutPesanan_pembelianNestedInput
    supplier?: SupplierUpdateOneWithoutPesanan_pembelianNestedInput
    permintaan_pembelian?: PermintaanPembelianUpdateOneWithoutPesanan_pembelianNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    id_permintaan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PenerimaanBarangUpsertWithoutFakturInput = {
    update: XOR<PenerimaanBarangUpdateWithoutFakturInput, PenerimaanBarangUncheckedUpdateWithoutFakturInput>
    create: XOR<PenerimaanBarangCreateWithoutFakturInput, PenerimaanBarangUncheckedCreateWithoutFakturInput>
    where?: PenerimaanBarangWhereInput
  }

  export type PenerimaanBarangUpdateToOneWithWhereWithoutFakturInput = {
    where?: PenerimaanBarangWhereInput
    data: XOR<PenerimaanBarangUpdateWithoutFakturInput, PenerimaanBarangUncheckedUpdateWithoutFakturInput>
  }

  export type PenerimaanBarangUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    tanggal_penerimaan?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice_no?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    kuantitas?: IntFieldUpdateOperationsInput | number
    status_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutPenerimaan_barangNestedInput
  }

  export type PenerimaanBarangUncheckedUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    tanggal_penerimaan?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice_no?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    kuantitas?: IntFieldUpdateOperationsInput | number
    status_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SupplierUpsertWithoutFakturInput = {
    update: XOR<SupplierUpdateWithoutFakturInput, SupplierUncheckedUpdateWithoutFakturInput>
    create: XOR<SupplierCreateWithoutFakturInput, SupplierUncheckedCreateWithoutFakturInput>
    where?: SupplierWhereInput
  }

  export type SupplierUpdateToOneWithWhereWithoutFakturInput = {
    where?: SupplierWhereInput
    data: XOR<SupplierUpdateWithoutFakturInput, SupplierUncheckedUpdateWithoutFakturInput>
  }

  export type SupplierUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUpdateManyWithoutSuppliersNestedInput
    jurnals?: JurnalUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUpdateManyWithoutSupplierNestedInput
    permintaanPembelian?: PermintaanPembelianUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUpdateManyWithoutSupplierNestedInput
  }

  export type SupplierUncheckedUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUncheckedUpdateManyWithoutSuppliersNestedInput
    jurnals?: JurnalUncheckedUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    permintaanPembelian?: PermintaanPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutSupplierNestedInput
  }

  export type PembayaranUpsertWithWhereUniqueWithoutFakturInput = {
    where: PembayaranWhereUniqueInput
    update: XOR<PembayaranUpdateWithoutFakturInput, PembayaranUncheckedUpdateWithoutFakturInput>
    create: XOR<PembayaranCreateWithoutFakturInput, PembayaranUncheckedCreateWithoutFakturInput>
  }

  export type PembayaranUpdateWithWhereUniqueWithoutFakturInput = {
    where: PembayaranWhereUniqueInput
    data: XOR<PembayaranUpdateWithoutFakturInput, PembayaranUncheckedUpdateWithoutFakturInput>
  }

  export type PembayaranUpdateManyWithWhereWithoutFakturInput = {
    where: PembayaranScalarWhereInput
    data: XOR<PembayaranUpdateManyMutationInput, PembayaranUncheckedUpdateManyWithoutFakturInput>
  }

  export type JurnalUpsertWithWhereUniqueWithoutFakturInput = {
    where: JurnalWhereUniqueInput
    update: XOR<JurnalUpdateWithoutFakturInput, JurnalUncheckedUpdateWithoutFakturInput>
    create: XOR<JurnalCreateWithoutFakturInput, JurnalUncheckedCreateWithoutFakturInput>
  }

  export type JurnalUpdateWithWhereUniqueWithoutFakturInput = {
    where: JurnalWhereUniqueInput
    data: XOR<JurnalUpdateWithoutFakturInput, JurnalUncheckedUpdateWithoutFakturInput>
  }

  export type JurnalUpdateManyWithWhereWithoutFakturInput = {
    where: JurnalScalarWhereInput
    data: XOR<JurnalUpdateManyMutationInput, JurnalUncheckedUpdateManyWithoutFakturInput>
  }

  export type BukuBesarUpsertWithWhereUniqueWithoutFakturInput = {
    where: BukuBesarWhereUniqueInput
    update: XOR<BukuBesarUpdateWithoutFakturInput, BukuBesarUncheckedUpdateWithoutFakturInput>
    create: XOR<BukuBesarCreateWithoutFakturInput, BukuBesarUncheckedCreateWithoutFakturInput>
  }

  export type BukuBesarUpdateWithWhereUniqueWithoutFakturInput = {
    where: BukuBesarWhereUniqueInput
    data: XOR<BukuBesarUpdateWithoutFakturInput, BukuBesarUncheckedUpdateWithoutFakturInput>
  }

  export type BukuBesarUpdateManyWithWhereWithoutFakturInput = {
    where: BukuBesarScalarWhereInput
    data: XOR<BukuBesarUpdateManyMutationInput, BukuBesarUncheckedUpdateManyWithoutFakturInput>
  }

  export type PesananPembelianCreateWithoutPembayaranInput = {
    id?: string
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    akun?: AkunCreateNestedOneWithoutPesanan_pembelianInput
    supplier?: SupplierCreateNestedOneWithoutPesanan_pembelianInput
    permintaan_pembelian?: PermintaanPembelianCreateNestedOneWithoutPesanan_pembelianInput
    buku_besar?: BukuBesarCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianUncheckedCreateWithoutPembayaranInput = {
    id?: string
    id_akun?: string | null
    id_supplier?: string | null
    id_permintaan_pembelian?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    jurnal?: JurnalUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    penerimaan_barang?: PenerimaanBarangUncheckedCreateNestedManyWithoutPesanan_pembelianInput
    faktur?: FakturUncheckedCreateNestedManyWithoutPesanan_pembelianInput
  }

  export type PesananPembelianCreateOrConnectWithoutPembayaranInput = {
    where: PesananPembelianWhereUniqueInput
    create: XOR<PesananPembelianCreateWithoutPembayaranInput, PesananPembelianUncheckedCreateWithoutPembayaranInput>
  }

  export type FakturCreateWithoutPembayaranInput = {
    id?: string
    nomor_faktur: string
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    pesanan_pembelian?: PesananPembelianCreateNestedOneWithoutFakturInput
    penerimaan_barang?: PenerimaanBarangCreateNestedOneWithoutFakturInput
    supplier?: SupplierCreateNestedOneWithoutFakturInput
    jurnal?: JurnalCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarCreateNestedManyWithoutFakturInput
  }

  export type FakturUncheckedCreateWithoutPembayaranInput = {
    id?: string
    nomor_faktur: string
    id_pesanan_pembelian?: string | null
    id_penerimaan_barang?: string | null
    id_supplier?: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
    jurnal?: JurnalUncheckedCreateNestedManyWithoutFakturInput
    buku_besar?: BukuBesarUncheckedCreateNestedManyWithoutFakturInput
  }

  export type FakturCreateOrConnectWithoutPembayaranInput = {
    where: FakturWhereUniqueInput
    create: XOR<FakturCreateWithoutPembayaranInput, FakturUncheckedCreateWithoutPembayaranInput>
  }

  export type SupplierCreateWithoutPembayaranInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarCreateNestedManyWithoutSuppliersInput
    jurnals?: JurnalCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianCreateNestedManyWithoutSupplierInput
    permintaanPembelian?: PermintaanPembelianCreateNestedManyWithoutSupplierInput
    faktur?: FakturCreateNestedManyWithoutSupplierInput
  }

  export type SupplierUncheckedCreateWithoutPembayaranInput = {
    id?: string
    nama: string
    telp: number
    saldo_hutang: number
    created_at?: Date | string
    deleted_at?: Date | string | null
    buku_besars?: BukuBesarUncheckedCreateNestedManyWithoutSuppliersInput
    jurnals?: JurnalUncheckedCreateNestedManyWithoutSuppliersInput
    pesanan_pembelian?: PesananPembelianUncheckedCreateNestedManyWithoutSupplierInput
    permintaanPembelian?: PermintaanPembelianUncheckedCreateNestedManyWithoutSupplierInput
    faktur?: FakturUncheckedCreateNestedManyWithoutSupplierInput
  }

  export type SupplierCreateOrConnectWithoutPembayaranInput = {
    where: SupplierWhereUniqueInput
    create: XOR<SupplierCreateWithoutPembayaranInput, SupplierUncheckedCreateWithoutPembayaranInput>
  }

  export type PesananPembelianUpsertWithoutPembayaranInput = {
    update: XOR<PesananPembelianUpdateWithoutPembayaranInput, PesananPembelianUncheckedUpdateWithoutPembayaranInput>
    create: XOR<PesananPembelianCreateWithoutPembayaranInput, PesananPembelianUncheckedCreateWithoutPembayaranInput>
    where?: PesananPembelianWhereInput
  }

  export type PesananPembelianUpdateToOneWithWhereWithoutPembayaranInput = {
    where?: PesananPembelianWhereInput
    data: XOR<PesananPembelianUpdateWithoutPembayaranInput, PesananPembelianUncheckedUpdateWithoutPembayaranInput>
  }

  export type PesananPembelianUpdateWithoutPembayaranInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutPesanan_pembelianNestedInput
    supplier?: SupplierUpdateOneWithoutPesanan_pembelianNestedInput
    permintaan_pembelian?: PermintaanPembelianUpdateOneWithoutPesanan_pembelianNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateWithoutPembayaranInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    id_permintaan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type FakturUpsertWithoutPembayaranInput = {
    update: XOR<FakturUpdateWithoutPembayaranInput, FakturUncheckedUpdateWithoutPembayaranInput>
    create: XOR<FakturCreateWithoutPembayaranInput, FakturUncheckedCreateWithoutPembayaranInput>
    where?: FakturWhereInput
  }

  export type FakturUpdateToOneWithWhereWithoutPembayaranInput = {
    where?: FakturWhereInput
    data: XOR<FakturUpdateWithoutPembayaranInput, FakturUncheckedUpdateWithoutPembayaranInput>
  }

  export type FakturUpdateWithoutPembayaranInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutFakturNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateOneWithoutFakturNestedInput
    supplier?: SupplierUpdateOneWithoutFakturNestedInput
    jurnal?: JurnalUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutFakturNestedInput
  }

  export type FakturUncheckedUpdateWithoutPembayaranInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_penerimaan_barang?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    jurnal?: JurnalUncheckedUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutFakturNestedInput
  }

  export type SupplierUpsertWithoutPembayaranInput = {
    update: XOR<SupplierUpdateWithoutPembayaranInput, SupplierUncheckedUpdateWithoutPembayaranInput>
    create: XOR<SupplierCreateWithoutPembayaranInput, SupplierUncheckedCreateWithoutPembayaranInput>
    where?: SupplierWhereInput
  }

  export type SupplierUpdateToOneWithWhereWithoutPembayaranInput = {
    where?: SupplierWhereInput
    data: XOR<SupplierUpdateWithoutPembayaranInput, SupplierUncheckedUpdateWithoutPembayaranInput>
  }

  export type SupplierUpdateWithoutPembayaranInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUpdateManyWithoutSuppliersNestedInput
    jurnals?: JurnalUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUpdateManyWithoutSupplierNestedInput
    permintaanPembelian?: PermintaanPembelianUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUpdateManyWithoutSupplierNestedInput
  }

  export type SupplierUncheckedUpdateWithoutPembayaranInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    telp?: IntFieldUpdateOperationsInput | number
    saldo_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    buku_besars?: BukuBesarUncheckedUpdateManyWithoutSuppliersNestedInput
    jurnals?: JurnalUncheckedUpdateManyWithoutSuppliersNestedInput
    pesanan_pembelian?: PesananPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    permintaanPembelian?: PermintaanPembelianUncheckedUpdateManyWithoutSupplierNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutSupplierNestedInput
  }

  export type UserCreateManyRoleInput = {
    id?: string
    name: string
    email: string
    password: string
    created_at?: Date | string
  }

  export type UserUpdateWithoutRoleInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateWithoutRoleInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyWithoutRoleInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarCreateManyAkunInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
  }

  export type JurnalCreateManyAkunInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
  }

  export type PesananPembelianCreateManyAkunInput = {
    id?: string
    id_supplier?: string | null
    id_permintaan_pembelian?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
  }

  export type BukuBesarUpdateWithoutAkunInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    suppliers?: SupplierUpdateOneWithoutBuku_besarsNestedInput
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutBuku_besarNestedInput
    faktur?: FakturUpdateOneWithoutBuku_besarNestedInput
  }

  export type BukuBesarUncheckedUpdateWithoutAkunInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarUncheckedUpdateManyWithoutAkunInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JurnalUpdateWithoutAkunInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    suppliers?: SupplierUpdateOneWithoutJurnalsNestedInput
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutJurnalNestedInput
    faktur?: FakturUpdateOneWithoutJurnalNestedInput
  }

  export type JurnalUncheckedUpdateWithoutAkunInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JurnalUncheckedUpdateManyWithoutAkunInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PesananPembelianUpdateWithoutAkunInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    supplier?: SupplierUpdateOneWithoutPesanan_pembelianNestedInput
    permintaan_pembelian?: PermintaanPembelianUpdateOneWithoutPesanan_pembelianNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateWithoutAkunInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    id_permintaan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateManyWithoutAkunInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    id_permintaan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarCreateManySuppliersInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_faktur?: string | null
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
  }

  export type JurnalCreateManySuppliersInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_faktur?: string | null
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
  }

  export type PesananPembelianCreateManySupplierInput = {
    id?: string
    id_akun?: string | null
    id_permintaan_pembelian?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
  }

  export type PermintaanPembelianCreateManySupplierInput = {
    id?: string
    nama_produk: string
    harga: number
    qty: number
    total: number
    created_at?: Date | string
    deleted_at?: Date | string | null
  }

  export type FakturCreateManySupplierInput = {
    id?: string
    nomor_faktur: string
    id_pesanan_pembelian?: string | null
    id_penerimaan_barang?: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
  }

  export type PembayaranCreateManySupplierInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    id_faktur?: string | null
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
  }

  export type BukuBesarUpdateWithoutSuppliersInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutBuku_besarNestedInput
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutBuku_besarNestedInput
    faktur?: FakturUpdateOneWithoutBuku_besarNestedInput
  }

  export type BukuBesarUncheckedUpdateWithoutSuppliersInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarUncheckedUpdateManyWithoutSuppliersInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JurnalUpdateWithoutSuppliersInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutJurnalNestedInput
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutJurnalNestedInput
    faktur?: FakturUpdateOneWithoutJurnalNestedInput
  }

  export type JurnalUncheckedUpdateWithoutSuppliersInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JurnalUncheckedUpdateManyWithoutSuppliersInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PesananPembelianUpdateWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutPesanan_pembelianNestedInput
    permintaan_pembelian?: PermintaanPembelianUpdateOneWithoutPesanan_pembelianNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_permintaan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateManyWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_permintaan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PermintaanPembelianUpdateWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    qty?: IntFieldUpdateOperationsInput | number
    total?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pesanan_pembelian?: PesananPembelianUpdateManyWithoutPermintaan_pembelianNestedInput
  }

  export type PermintaanPembelianUncheckedUpdateWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    qty?: IntFieldUpdateOperationsInput | number
    total?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    pesanan_pembelian?: PesananPembelianUncheckedUpdateManyWithoutPermintaan_pembelianNestedInput
  }

  export type PermintaanPembelianUncheckedUpdateManyWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    qty?: IntFieldUpdateOperationsInput | number
    total?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FakturUpdateWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutFakturNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateOneWithoutFakturNestedInput
    pembayaran?: PembayaranUpdateManyWithoutFakturNestedInput
    jurnal?: JurnalUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutFakturNestedInput
  }

  export type FakturUncheckedUpdateWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_penerimaan_barang?: NullableStringFieldUpdateOperationsInput | string | null
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pembayaran?: PembayaranUncheckedUpdateManyWithoutFakturNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutFakturNestedInput
  }

  export type FakturUncheckedUpdateManyWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_penerimaan_barang?: NullableStringFieldUpdateOperationsInput | string | null
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PembayaranUpdateWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutPembayaranNestedInput
    faktur?: FakturUpdateOneWithoutPembayaranNestedInput
  }

  export type PembayaranUncheckedUpdateWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PembayaranUncheckedUpdateManyWithoutSupplierInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PesananPembelianCreateManyPermintaan_pembelianInput = {
    id?: string
    id_akun?: string | null
    id_supplier?: string | null
    invoice: string
    nama_pesanan: string
    total: number
    tipe_pembayaran: $Enums.TipePembayaran
    nominal_pembayaran: number
    tanggal_jatuh_tempo: Date | string
    created_at?: Date | string
  }

  export type PesananPembelianUpdateWithoutPermintaan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutPesanan_pembelianNestedInput
    supplier?: SupplierUpdateOneWithoutPesanan_pembelianNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateWithoutPermintaan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    pembayaran?: PembayaranUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    penerimaan_barang?: PenerimaanBarangUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
    faktur?: FakturUncheckedUpdateManyWithoutPesanan_pembelianNestedInput
  }

  export type PesananPembelianUncheckedUpdateManyWithoutPermintaan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: StringFieldUpdateOperationsInput | string
    nama_pesanan?: StringFieldUpdateOperationsInput | string
    total?: IntFieldUpdateOperationsInput | number
    tipe_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    nominal_pembayaran?: IntFieldUpdateOperationsInput | number
    tanggal_jatuh_tempo?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarCreateManyPesanan_pembelianInput = {
    id?: string
    id_akun?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
  }

  export type JurnalCreateManyPesanan_pembelianInput = {
    id?: string
    id_akun?: string | null
    id_hutang?: string | null
    id_faktur?: string | null
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
  }

  export type PembayaranCreateManyPesanan_pembelianInput = {
    id?: string
    id_faktur?: string | null
    id_supplier?: string | null
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
  }

  export type PenerimaanBarangCreateManyPesanan_pembelianInput = {
    id?: string
    tanggal_penerimaan: Date | string
    invoice_no: string
    nama_produk: string
    kuantitas: number
    status_pembayaran: $Enums.TipePembayaran
    created_at?: Date | string
  }

  export type FakturCreateManyPesanan_pembelianInput = {
    id?: string
    nomor_faktur: string
    id_penerimaan_barang?: string | null
    id_supplier?: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
  }

  export type BukuBesarUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutBuku_besarNestedInput
    suppliers?: SupplierUpdateOneWithoutBuku_besarsNestedInput
    faktur?: FakturUpdateOneWithoutBuku_besarNestedInput
  }

  export type BukuBesarUncheckedUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarUncheckedUpdateManyWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JurnalUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutJurnalNestedInput
    suppliers?: SupplierUpdateOneWithoutJurnalsNestedInput
    faktur?: FakturUpdateOneWithoutJurnalNestedInput
  }

  export type JurnalUncheckedUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JurnalUncheckedUpdateManyWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PembayaranUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    faktur?: FakturUpdateOneWithoutPembayaranNestedInput
    supplier?: SupplierUpdateOneWithoutPembayaranNestedInput
  }

  export type PembayaranUncheckedUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PembayaranUncheckedUpdateManyWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_faktur?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PenerimaanBarangUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    tanggal_penerimaan?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice_no?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    kuantitas?: IntFieldUpdateOperationsInput | number
    status_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    faktur?: FakturUpdateManyWithoutPenerimaan_barangNestedInput
  }

  export type PenerimaanBarangUncheckedUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    tanggal_penerimaan?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice_no?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    kuantitas?: IntFieldUpdateOperationsInput | number
    status_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    faktur?: FakturUncheckedUpdateManyWithoutPenerimaan_barangNestedInput
  }

  export type PenerimaanBarangUncheckedUpdateManyWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    tanggal_penerimaan?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice_no?: StringFieldUpdateOperationsInput | string
    nama_produk?: StringFieldUpdateOperationsInput | string
    kuantitas?: IntFieldUpdateOperationsInput | number
    status_pembayaran?: EnumTipePembayaranFieldUpdateOperationsInput | $Enums.TipePembayaran
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FakturUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    penerimaan_barang?: PenerimaanBarangUpdateOneWithoutFakturNestedInput
    supplier?: SupplierUpdateOneWithoutFakturNestedInput
    pembayaran?: PembayaranUpdateManyWithoutFakturNestedInput
    jurnal?: JurnalUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutFakturNestedInput
  }

  export type FakturUncheckedUpdateWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    id_penerimaan_barang?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pembayaran?: PembayaranUncheckedUpdateManyWithoutFakturNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutFakturNestedInput
  }

  export type FakturUncheckedUpdateManyWithoutPesanan_pembelianInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    id_penerimaan_barang?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FakturCreateManyPenerimaan_barangInput = {
    id?: string
    nomor_faktur: string
    id_pesanan_pembelian?: string | null
    id_supplier?: string | null
    total_tagihan: number
    status_faktur: $Enums.StatusFaktur
    created_at?: Date | string
  }

  export type FakturUpdateWithoutPenerimaan_barangInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutFakturNestedInput
    supplier?: SupplierUpdateOneWithoutFakturNestedInput
    pembayaran?: PembayaranUpdateManyWithoutFakturNestedInput
    jurnal?: JurnalUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUpdateManyWithoutFakturNestedInput
  }

  export type FakturUncheckedUpdateWithoutPenerimaan_barangInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pembayaran?: PembayaranUncheckedUpdateManyWithoutFakturNestedInput
    jurnal?: JurnalUncheckedUpdateManyWithoutFakturNestedInput
    buku_besar?: BukuBesarUncheckedUpdateManyWithoutFakturNestedInput
  }

  export type FakturUncheckedUpdateManyWithoutPenerimaan_barangInput = {
    id?: StringFieldUpdateOperationsInput | string
    nomor_faktur?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    total_tagihan?: FloatFieldUpdateOperationsInput | number
    status_faktur?: EnumStatusFakturFieldUpdateOperationsInput | $Enums.StatusFaktur
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PembayaranCreateManyFakturInput = {
    id?: string
    id_pesanan_pembelian?: string | null
    id_supplier?: string | null
    invoice_pembayaran_hutang: string
    nama_pembayaran_hutang: string
    nominal_pembayaran_hutang: number
    created_at?: Date | string
  }

  export type JurnalCreateManyFakturInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    nama_jurnal_umum: string
    debet: number
    kredit: number
    created_at?: Date | string
  }

  export type BukuBesarCreateManyFakturInput = {
    id?: string
    id_akun?: string | null
    id_pesanan_pembelian?: string | null
    id_hutang?: string | null
    nama_buku_besar: string
    debet: number
    kredit: number
    saldo: number
    created_at?: Date | string
  }

  export type PembayaranUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutPembayaranNestedInput
    supplier?: SupplierUpdateOneWithoutPembayaranNestedInput
  }

  export type PembayaranUncheckedUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PembayaranUncheckedUpdateManyWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_supplier?: NullableStringFieldUpdateOperationsInput | string | null
    invoice_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nama_pembayaran_hutang?: StringFieldUpdateOperationsInput | string
    nominal_pembayaran_hutang?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JurnalUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutJurnalNestedInput
    suppliers?: SupplierUpdateOneWithoutJurnalsNestedInput
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutJurnalNestedInput
  }

  export type JurnalUncheckedUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JurnalUncheckedUpdateManyWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    nama_jurnal_umum?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    akun?: AkunUpdateOneWithoutBuku_besarNestedInput
    suppliers?: SupplierUpdateOneWithoutBuku_besarsNestedInput
    pesanan_pembelian?: PesananPembelianUpdateOneWithoutBuku_besarNestedInput
  }

  export type BukuBesarUncheckedUpdateWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BukuBesarUncheckedUpdateManyWithoutFakturInput = {
    id?: StringFieldUpdateOperationsInput | string
    id_akun?: NullableStringFieldUpdateOperationsInput | string | null
    id_pesanan_pembelian?: NullableStringFieldUpdateOperationsInput | string | null
    id_hutang?: NullableStringFieldUpdateOperationsInput | string | null
    nama_buku_besar?: StringFieldUpdateOperationsInput | string
    debet?: FloatFieldUpdateOperationsInput | number
    kredit?: FloatFieldUpdateOperationsInput | number
    saldo?: FloatFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}