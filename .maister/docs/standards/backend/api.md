## API Design

### Response Fields on Purpose
A response returns the fields its caller needs, chosen in code, never a whole model or row serialised as it is: a password hash, a token or an internal flag added to the model later would leave with it.

### Fetching URLs From Input
When server code fetches a URL taken from a request, a webhook or stored user data, fetch only allowlisted hosts when the set is known. Otherwise resolve the host, refuse loopback, private, link-local and cloud-metadata addresses, connect to the address you checked and turn off redirects: checking the URL string is not enough.
