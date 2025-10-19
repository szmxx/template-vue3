/**
 * 将路径字符串转换为嵌套对象结构
 * @param path - 路径字符串，使用'/'分隔层级，如 'global/error'
 * @param value - 最深层级的值
 * @param target - 目标对象，默认为空对象
 * @returns 返回构建好的嵌套对象
 */
export function pathToObject(
  path: string,
  value: Record<string, unknown>,
  target: Record<string, any> = {},
): Record<string, unknown> {
  const pathList = path.split('/')
  let obj: Record<string, any> = target

  for (let i = 0; i < pathList.length; i++) {
    const key = pathList[i]!
    if (i === pathList.length - 1) {
      obj[key] = value
    }
    else {
      obj[key] = Object.assign({}, obj[key])
    }
    obj = obj[key] as Record<string, unknown>
  }

  return target
}
