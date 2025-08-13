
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
 * Model USUARIO
 * 
 */
export type USUARIO = $Result.DefaultSelection<Prisma.$USUARIOPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more USUARIOS
 * const uSUARIOS = await prisma.uSUARIO.findMany()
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
   * // Fetch zero or more USUARIOS
   * const uSUARIOS = await prisma.uSUARIO.findMany()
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
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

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
   * `prisma.uSUARIO`: Exposes CRUD operations for the **USUARIO** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more USUARIOS
    * const uSUARIOS = await prisma.uSUARIO.findMany()
    * ```
    */
  get uSUARIO(): Prisma.USUARIODelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.13.0
   * Query Engine version: 361e86d0ea4987e9f53a565309b3eed797a6bcbd
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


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
    USUARIO: 'USUARIO'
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
      modelProps: "uSUARIO"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      USUARIO: {
        payload: Prisma.$USUARIOPayload<ExtArgs>
        fields: Prisma.USUARIOFieldRefs
        operations: {
          findUnique: {
            args: Prisma.USUARIOFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$USUARIOPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.USUARIOFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$USUARIOPayload>
          }
          findFirst: {
            args: Prisma.USUARIOFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$USUARIOPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.USUARIOFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$USUARIOPayload>
          }
          findMany: {
            args: Prisma.USUARIOFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$USUARIOPayload>[]
          }
          create: {
            args: Prisma.USUARIOCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$USUARIOPayload>
          }
          createMany: {
            args: Prisma.USUARIOCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.USUARIODeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$USUARIOPayload>
          }
          update: {
            args: Prisma.USUARIOUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$USUARIOPayload>
          }
          deleteMany: {
            args: Prisma.USUARIODeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.USUARIOUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.USUARIOUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$USUARIOPayload>
          }
          aggregate: {
            args: Prisma.USUARIOAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUSUARIO>
          }
          groupBy: {
            args: Prisma.USUARIOGroupByArgs<ExtArgs>
            result: $Utils.Optional<USUARIOGroupByOutputType>[]
          }
          count: {
            args: Prisma.USUARIOCountArgs<ExtArgs>
            result: $Utils.Optional<USUARIOCountAggregateOutputType> | number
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
    uSUARIO?: USUARIOOmit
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

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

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
   * Models
   */

  /**
   * Model USUARIO
   */

  export type AggregateUSUARIO = {
    _count: USUARIOCountAggregateOutputType | null
    _min: USUARIOMinAggregateOutputType | null
    _max: USUARIOMaxAggregateOutputType | null
  }

  export type USUARIOMinAggregateOutputType = {
    name: string | null
    email: string | null
  }

  export type USUARIOMaxAggregateOutputType = {
    name: string | null
    email: string | null
  }

  export type USUARIOCountAggregateOutputType = {
    name: number
    email: number
    _all: number
  }


  export type USUARIOMinAggregateInputType = {
    name?: true
    email?: true
  }

  export type USUARIOMaxAggregateInputType = {
    name?: true
    email?: true
  }

  export type USUARIOCountAggregateInputType = {
    name?: true
    email?: true
    _all?: true
  }

  export type USUARIOAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which USUARIO to aggregate.
     */
    where?: USUARIOWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of USUARIOS to fetch.
     */
    orderBy?: USUARIOOrderByWithRelationInput | USUARIOOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: USUARIOWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` USUARIOS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` USUARIOS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned USUARIOS
    **/
    _count?: true | USUARIOCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: USUARIOMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: USUARIOMaxAggregateInputType
  }

  export type GetUSUARIOAggregateType<T extends USUARIOAggregateArgs> = {
        [P in keyof T & keyof AggregateUSUARIO]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUSUARIO[P]>
      : GetScalarType<T[P], AggregateUSUARIO[P]>
  }




  export type USUARIOGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: USUARIOWhereInput
    orderBy?: USUARIOOrderByWithAggregationInput | USUARIOOrderByWithAggregationInput[]
    by: USUARIOScalarFieldEnum[] | USUARIOScalarFieldEnum
    having?: USUARIOScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: USUARIOCountAggregateInputType | true
    _min?: USUARIOMinAggregateInputType
    _max?: USUARIOMaxAggregateInputType
  }

  export type USUARIOGroupByOutputType = {
    name: string
    email: string
    _count: USUARIOCountAggregateOutputType | null
    _min: USUARIOMinAggregateOutputType | null
    _max: USUARIOMaxAggregateOutputType | null
  }

  type GetUSUARIOGroupByPayload<T extends USUARIOGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<USUARIOGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof USUARIOGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], USUARIOGroupByOutputType[P]>
            : GetScalarType<T[P], USUARIOGroupByOutputType[P]>
        }
      >
    >


  export type USUARIOSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    name?: boolean
    email?: boolean
  }, ExtArgs["result"]["uSUARIO"]>



  export type USUARIOSelectScalar = {
    name?: boolean
    email?: boolean
  }

  export type USUARIOOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"name" | "email", ExtArgs["result"]["uSUARIO"]>

  export type $USUARIOPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "USUARIO"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      name: string
      email: string
    }, ExtArgs["result"]["uSUARIO"]>
    composites: {}
  }

  type USUARIOGetPayload<S extends boolean | null | undefined | USUARIODefaultArgs> = $Result.GetResult<Prisma.$USUARIOPayload, S>

  type USUARIOCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<USUARIOFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: USUARIOCountAggregateInputType | true
    }

  export interface USUARIODelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['USUARIO'], meta: { name: 'USUARIO' } }
    /**
     * Find zero or one USUARIO that matches the filter.
     * @param {USUARIOFindUniqueArgs} args - Arguments to find a USUARIO
     * @example
     * // Get one USUARIO
     * const uSUARIO = await prisma.uSUARIO.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends USUARIOFindUniqueArgs>(args: SelectSubset<T, USUARIOFindUniqueArgs<ExtArgs>>): Prisma__USUARIOClient<$Result.GetResult<Prisma.$USUARIOPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one USUARIO that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {USUARIOFindUniqueOrThrowArgs} args - Arguments to find a USUARIO
     * @example
     * // Get one USUARIO
     * const uSUARIO = await prisma.uSUARIO.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends USUARIOFindUniqueOrThrowArgs>(args: SelectSubset<T, USUARIOFindUniqueOrThrowArgs<ExtArgs>>): Prisma__USUARIOClient<$Result.GetResult<Prisma.$USUARIOPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first USUARIO that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {USUARIOFindFirstArgs} args - Arguments to find a USUARIO
     * @example
     * // Get one USUARIO
     * const uSUARIO = await prisma.uSUARIO.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends USUARIOFindFirstArgs>(args?: SelectSubset<T, USUARIOFindFirstArgs<ExtArgs>>): Prisma__USUARIOClient<$Result.GetResult<Prisma.$USUARIOPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first USUARIO that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {USUARIOFindFirstOrThrowArgs} args - Arguments to find a USUARIO
     * @example
     * // Get one USUARIO
     * const uSUARIO = await prisma.uSUARIO.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends USUARIOFindFirstOrThrowArgs>(args?: SelectSubset<T, USUARIOFindFirstOrThrowArgs<ExtArgs>>): Prisma__USUARIOClient<$Result.GetResult<Prisma.$USUARIOPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more USUARIOS that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {USUARIOFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all USUARIOS
     * const uSUARIOS = await prisma.uSUARIO.findMany()
     * 
     * // Get first 10 USUARIOS
     * const uSUARIOS = await prisma.uSUARIO.findMany({ take: 10 })
     * 
     * // Only select the `name`
     * const uSUARIOWithNameOnly = await prisma.uSUARIO.findMany({ select: { name: true } })
     * 
     */
    findMany<T extends USUARIOFindManyArgs>(args?: SelectSubset<T, USUARIOFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$USUARIOPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a USUARIO.
     * @param {USUARIOCreateArgs} args - Arguments to create a USUARIO.
     * @example
     * // Create one USUARIO
     * const USUARIO = await prisma.uSUARIO.create({
     *   data: {
     *     // ... data to create a USUARIO
     *   }
     * })
     * 
     */
    create<T extends USUARIOCreateArgs>(args: SelectSubset<T, USUARIOCreateArgs<ExtArgs>>): Prisma__USUARIOClient<$Result.GetResult<Prisma.$USUARIOPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many USUARIOS.
     * @param {USUARIOCreateManyArgs} args - Arguments to create many USUARIOS.
     * @example
     * // Create many USUARIOS
     * const uSUARIO = await prisma.uSUARIO.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends USUARIOCreateManyArgs>(args?: SelectSubset<T, USUARIOCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a USUARIO.
     * @param {USUARIODeleteArgs} args - Arguments to delete one USUARIO.
     * @example
     * // Delete one USUARIO
     * const USUARIO = await prisma.uSUARIO.delete({
     *   where: {
     *     // ... filter to delete one USUARIO
     *   }
     * })
     * 
     */
    delete<T extends USUARIODeleteArgs>(args: SelectSubset<T, USUARIODeleteArgs<ExtArgs>>): Prisma__USUARIOClient<$Result.GetResult<Prisma.$USUARIOPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one USUARIO.
     * @param {USUARIOUpdateArgs} args - Arguments to update one USUARIO.
     * @example
     * // Update one USUARIO
     * const uSUARIO = await prisma.uSUARIO.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends USUARIOUpdateArgs>(args: SelectSubset<T, USUARIOUpdateArgs<ExtArgs>>): Prisma__USUARIOClient<$Result.GetResult<Prisma.$USUARIOPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more USUARIOS.
     * @param {USUARIODeleteManyArgs} args - Arguments to filter USUARIOS to delete.
     * @example
     * // Delete a few USUARIOS
     * const { count } = await prisma.uSUARIO.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends USUARIODeleteManyArgs>(args?: SelectSubset<T, USUARIODeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more USUARIOS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {USUARIOUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many USUARIOS
     * const uSUARIO = await prisma.uSUARIO.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends USUARIOUpdateManyArgs>(args: SelectSubset<T, USUARIOUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one USUARIO.
     * @param {USUARIOUpsertArgs} args - Arguments to update or create a USUARIO.
     * @example
     * // Update or create a USUARIO
     * const uSUARIO = await prisma.uSUARIO.upsert({
     *   create: {
     *     // ... data to create a USUARIO
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the USUARIO we want to update
     *   }
     * })
     */
    upsert<T extends USUARIOUpsertArgs>(args: SelectSubset<T, USUARIOUpsertArgs<ExtArgs>>): Prisma__USUARIOClient<$Result.GetResult<Prisma.$USUARIOPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of USUARIOS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {USUARIOCountArgs} args - Arguments to filter USUARIOS to count.
     * @example
     * // Count the number of USUARIOS
     * const count = await prisma.uSUARIO.count({
     *   where: {
     *     // ... the filter for the USUARIOS we want to count
     *   }
     * })
    **/
    count<T extends USUARIOCountArgs>(
      args?: Subset<T, USUARIOCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], USUARIOCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a USUARIO.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {USUARIOAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends USUARIOAggregateArgs>(args: Subset<T, USUARIOAggregateArgs>): Prisma.PrismaPromise<GetUSUARIOAggregateType<T>>

    /**
     * Group by USUARIO.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {USUARIOGroupByArgs} args - Group by arguments.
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
      T extends USUARIOGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: USUARIOGroupByArgs['orderBy'] }
        : { orderBy?: USUARIOGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, USUARIOGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUSUARIOGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the USUARIO model
   */
  readonly fields: USUARIOFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for USUARIO.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__USUARIOClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the USUARIO model
   */
  interface USUARIOFieldRefs {
    readonly name: FieldRef<"USUARIO", 'String'>
    readonly email: FieldRef<"USUARIO", 'String'>
  }
    

  // Custom InputTypes
  /**
   * USUARIO findUnique
   */
  export type USUARIOFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the USUARIO
     */
    select?: USUARIOSelect<ExtArgs> | null
    /**
     * Omit specific fields from the USUARIO
     */
    omit?: USUARIOOmit<ExtArgs> | null
    /**
     * Filter, which USUARIO to fetch.
     */
    where: USUARIOWhereUniqueInput
  }

  /**
   * USUARIO findUniqueOrThrow
   */
  export type USUARIOFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the USUARIO
     */
    select?: USUARIOSelect<ExtArgs> | null
    /**
     * Omit specific fields from the USUARIO
     */
    omit?: USUARIOOmit<ExtArgs> | null
    /**
     * Filter, which USUARIO to fetch.
     */
    where: USUARIOWhereUniqueInput
  }

  /**
   * USUARIO findFirst
   */
  export type USUARIOFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the USUARIO
     */
    select?: USUARIOSelect<ExtArgs> | null
    /**
     * Omit specific fields from the USUARIO
     */
    omit?: USUARIOOmit<ExtArgs> | null
    /**
     * Filter, which USUARIO to fetch.
     */
    where?: USUARIOWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of USUARIOS to fetch.
     */
    orderBy?: USUARIOOrderByWithRelationInput | USUARIOOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for USUARIOS.
     */
    cursor?: USUARIOWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` USUARIOS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` USUARIOS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of USUARIOS.
     */
    distinct?: USUARIOScalarFieldEnum | USUARIOScalarFieldEnum[]
  }

  /**
   * USUARIO findFirstOrThrow
   */
  export type USUARIOFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the USUARIO
     */
    select?: USUARIOSelect<ExtArgs> | null
    /**
     * Omit specific fields from the USUARIO
     */
    omit?: USUARIOOmit<ExtArgs> | null
    /**
     * Filter, which USUARIO to fetch.
     */
    where?: USUARIOWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of USUARIOS to fetch.
     */
    orderBy?: USUARIOOrderByWithRelationInput | USUARIOOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for USUARIOS.
     */
    cursor?: USUARIOWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` USUARIOS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` USUARIOS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of USUARIOS.
     */
    distinct?: USUARIOScalarFieldEnum | USUARIOScalarFieldEnum[]
  }

  /**
   * USUARIO findMany
   */
  export type USUARIOFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the USUARIO
     */
    select?: USUARIOSelect<ExtArgs> | null
    /**
     * Omit specific fields from the USUARIO
     */
    omit?: USUARIOOmit<ExtArgs> | null
    /**
     * Filter, which USUARIOS to fetch.
     */
    where?: USUARIOWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of USUARIOS to fetch.
     */
    orderBy?: USUARIOOrderByWithRelationInput | USUARIOOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing USUARIOS.
     */
    cursor?: USUARIOWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` USUARIOS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` USUARIOS.
     */
    skip?: number
    distinct?: USUARIOScalarFieldEnum | USUARIOScalarFieldEnum[]
  }

  /**
   * USUARIO create
   */
  export type USUARIOCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the USUARIO
     */
    select?: USUARIOSelect<ExtArgs> | null
    /**
     * Omit specific fields from the USUARIO
     */
    omit?: USUARIOOmit<ExtArgs> | null
    /**
     * The data needed to create a USUARIO.
     */
    data: XOR<USUARIOCreateInput, USUARIOUncheckedCreateInput>
  }

  /**
   * USUARIO createMany
   */
  export type USUARIOCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many USUARIOS.
     */
    data: USUARIOCreateManyInput | USUARIOCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * USUARIO update
   */
  export type USUARIOUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the USUARIO
     */
    select?: USUARIOSelect<ExtArgs> | null
    /**
     * Omit specific fields from the USUARIO
     */
    omit?: USUARIOOmit<ExtArgs> | null
    /**
     * The data needed to update a USUARIO.
     */
    data: XOR<USUARIOUpdateInput, USUARIOUncheckedUpdateInput>
    /**
     * Choose, which USUARIO to update.
     */
    where: USUARIOWhereUniqueInput
  }

  /**
   * USUARIO updateMany
   */
  export type USUARIOUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update USUARIOS.
     */
    data: XOR<USUARIOUpdateManyMutationInput, USUARIOUncheckedUpdateManyInput>
    /**
     * Filter which USUARIOS to update
     */
    where?: USUARIOWhereInput
    /**
     * Limit how many USUARIOS to update.
     */
    limit?: number
  }

  /**
   * USUARIO upsert
   */
  export type USUARIOUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the USUARIO
     */
    select?: USUARIOSelect<ExtArgs> | null
    /**
     * Omit specific fields from the USUARIO
     */
    omit?: USUARIOOmit<ExtArgs> | null
    /**
     * The filter to search for the USUARIO to update in case it exists.
     */
    where: USUARIOWhereUniqueInput
    /**
     * In case the USUARIO found by the `where` argument doesn't exist, create a new USUARIO with this data.
     */
    create: XOR<USUARIOCreateInput, USUARIOUncheckedCreateInput>
    /**
     * In case the USUARIO was found with the provided `where` argument, update it with this data.
     */
    update: XOR<USUARIOUpdateInput, USUARIOUncheckedUpdateInput>
  }

  /**
   * USUARIO delete
   */
  export type USUARIODeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the USUARIO
     */
    select?: USUARIOSelect<ExtArgs> | null
    /**
     * Omit specific fields from the USUARIO
     */
    omit?: USUARIOOmit<ExtArgs> | null
    /**
     * Filter which USUARIO to delete.
     */
    where: USUARIOWhereUniqueInput
  }

  /**
   * USUARIO deleteMany
   */
  export type USUARIODeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which USUARIOS to delete
     */
    where?: USUARIOWhereInput
    /**
     * Limit how many USUARIOS to delete.
     */
    limit?: number
  }

  /**
   * USUARIO without action
   */
  export type USUARIODefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the USUARIO
     */
    select?: USUARIOSelect<ExtArgs> | null
    /**
     * Omit specific fields from the USUARIO
     */
    omit?: USUARIOOmit<ExtArgs> | null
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


  export const USUARIOScalarFieldEnum: {
    name: 'name',
    email: 'email'
  };

  export type USUARIOScalarFieldEnum = (typeof USUARIOScalarFieldEnum)[keyof typeof USUARIOScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const USUARIOOrderByRelevanceFieldEnum: {
    name: 'name',
    email: 'email'
  };

  export type USUARIOOrderByRelevanceFieldEnum = (typeof USUARIOOrderByRelevanceFieldEnum)[keyof typeof USUARIOOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    
  /**
   * Deep Input Types
   */


  export type USUARIOWhereInput = {
    AND?: USUARIOWhereInput | USUARIOWhereInput[]
    OR?: USUARIOWhereInput[]
    NOT?: USUARIOWhereInput | USUARIOWhereInput[]
    name?: StringFilter<"USUARIO"> | string
    email?: StringFilter<"USUARIO"> | string
  }

  export type USUARIOOrderByWithRelationInput = {
    name?: SortOrder
    email?: SortOrder
    _relevance?: USUARIOOrderByRelevanceInput
  }

  export type USUARIOWhereUniqueInput = Prisma.AtLeast<{
    email?: string
    AND?: USUARIOWhereInput | USUARIOWhereInput[]
    OR?: USUARIOWhereInput[]
    NOT?: USUARIOWhereInput | USUARIOWhereInput[]
    name?: StringFilter<"USUARIO"> | string
  }, "email">

  export type USUARIOOrderByWithAggregationInput = {
    name?: SortOrder
    email?: SortOrder
    _count?: USUARIOCountOrderByAggregateInput
    _max?: USUARIOMaxOrderByAggregateInput
    _min?: USUARIOMinOrderByAggregateInput
  }

  export type USUARIOScalarWhereWithAggregatesInput = {
    AND?: USUARIOScalarWhereWithAggregatesInput | USUARIOScalarWhereWithAggregatesInput[]
    OR?: USUARIOScalarWhereWithAggregatesInput[]
    NOT?: USUARIOScalarWhereWithAggregatesInput | USUARIOScalarWhereWithAggregatesInput[]
    name?: StringWithAggregatesFilter<"USUARIO"> | string
    email?: StringWithAggregatesFilter<"USUARIO"> | string
  }

  export type USUARIOCreateInput = {
    name: string
    email: string
  }

  export type USUARIOUncheckedCreateInput = {
    name: string
    email: string
  }

  export type USUARIOUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
  }

  export type USUARIOUncheckedUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
  }

  export type USUARIOCreateManyInput = {
    name: string
    email: string
  }

  export type USUARIOUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
  }

  export type USUARIOUncheckedUpdateManyInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type USUARIOOrderByRelevanceInput = {
    fields: USUARIOOrderByRelevanceFieldEnum | USUARIOOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type USUARIOCountOrderByAggregateInput = {
    name?: SortOrder
    email?: SortOrder
  }

  export type USUARIOMaxOrderByAggregateInput = {
    name?: SortOrder
    email?: SortOrder
  }

  export type USUARIOMinOrderByAggregateInput = {
    name?: SortOrder
    email?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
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