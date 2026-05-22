/** @description 对象键值联合类型 */
type ObjToKeyValUnion<T> = {
  [K in keyof T]: { key: K; value: T[K] };
}[keyof T];

/** @description 对象键值元组类型 */
type ObjToKeyValArray<T> = {
  [K in keyof T]: [K, T[K]];
}[keyof T];

/** @description 对象值联合类型 */
type ObjToSelectedValueUnion<T> = {
  [K in keyof T]: T[K];
}[keyof T];

/** @description 指定属性可选类型 */
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/** @description 提取可选属性类型 */
type GetOptional<T> = {
  [P in keyof T as T[P] extends Required<T>[P] ? never : P]: T[P];
};
