// Runs only on the server (or during prerender), so the token never reaches the browser.
const query = `
  query user($login: String!) {
    user(login: $login) {
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            id
            url
            name
            description
            repositoryTopics(first: 10) { nodes { topic { name } } }
            primaryLanguage { id name color }
          }
        }
      }
    }
  }
`

export default defineEventHandler(async () => {
  const { githubToken } = useRuntimeConfig()
  if (!githubToken) return []

  try {
    const { data } = await $fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `Bearer ${githubToken}` },
      body: { query, variables: { login: 'rsales' } },
    })
    return data?.user?.pinnedItems?.nodes ?? []
  } catch (error) {
    // Log only the status: the full error can include request headers.
    console.error('[github-pins] request failed with status', error?.response?.status ?? 'unknown')
    return []
  }
})
