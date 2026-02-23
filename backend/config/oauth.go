package config

import (
	"context"
	"os"

	"golang.org/x/oauth2"
	"golang.org/x/oauth2/google"
	"github.com/coreos/go-oidc/v3/oidc"
)

var (
	OAuthConfig *oauth2.Config
	OIDCVerifier *oidc.IDTokenVerifier
)

func SetupOAuth() {

	provider, err := oidc.NewProvider(context.Background(), os.Getenv("OAUTH_PROVIDER_URL"))
	if err != nil {
		panic(err)
	}

	OIDCVerifier = provider.Verifier(&oidc.Config{
		ClientID: os.Getenv("OAUTH_CLIENT_ID"),
	})

	OAuthConfig = &oauth2.Config{
		ClientID:     os.Getenv("OAUTH_CLIENT_ID"),
		ClientSecret: os.Getenv("OAUTH_CLIENT_SECRET"),
		RedirectURL:  os.Getenv("OAUTH_REDIRECT_URL"),
		Endpoint:     google.Endpoint, // later replace with provider.Endpoint()
		Scopes:       []string{oidc.ScopeOpenID, "profile", "email"},
	}
}


