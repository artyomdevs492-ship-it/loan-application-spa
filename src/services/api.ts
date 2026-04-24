import { WORKPLACES_STORAGE_KEY } from '../entities/application/model/constants.ts'
import type { DummyJsonCreateProductResponse } from '../types/api.ts'

type RequestOptions = {
  signal?: AbortSignal
}

let workplacesCache: string[] | null = null
let workplacesRequest: Promise<string[]> | null = null

function readCachedWorkplaces() {
  if (typeof window === 'undefined') {
    return null
  }

  const rawValue = window.localStorage.getItem(WORKPLACES_STORAGE_KEY)

  if (!rawValue) {
    return null
  }

  try {
    const parsedValue = JSON.parse(rawValue) as unknown

    if (Array.isArray(parsedValue) && parsedValue.every((item) => typeof item === 'string')) {
      return parsedValue
    }
  } catch {
    window.localStorage.removeItem(WORKPLACES_STORAGE_KEY)
  }

  return null
}

function persistWorkplaces(categories: string[]) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(WORKPLACES_STORAGE_KEY, JSON.stringify(categories))
}

export async function getWorkplaceCategories(options: RequestOptions = {}) {
  if (workplacesCache) {
    return workplacesCache
  }

  const cachedWorkplaces = readCachedWorkplaces()

  if (cachedWorkplaces) {
    workplacesCache = cachedWorkplaces
    return cachedWorkplaces
  }

  if (!workplacesRequest) {
    workplacesRequest = fetch('https://dummyjson.com/products/category-list', {
      signal: options.signal,
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error('Не удалось получить список мест работы.')
        }

        const data = (await response.json()) as unknown

        if (!Array.isArray(data) || !data.every((item) => typeof item === 'string')) {
          throw new Error('Сервер вернул неожиданный формат списка категорий.')
        }

        workplacesCache = data
        persistWorkplaces(data)
        return data
      })
      .finally(() => {
        workplacesRequest = null
      })
  }

  return workplacesRequest
}

export async function createProduct(title: string, options: RequestOptions = {}) {
  const response = await fetch('https://dummyjson.com/products/add', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title }),
    signal: options.signal,
  })

  if (!response.ok) {
    throw new Error('Не удалось отправить заявку.')
  }

  return (await response.json()) as DummyJsonCreateProductResponse
}
